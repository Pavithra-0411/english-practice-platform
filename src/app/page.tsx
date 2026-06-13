'use client';

import { useState, useEffect } from 'react';
import TopicScreen from '@/components/TopicScreen';
import AudioRecorder from '@/components/AudioRecorder';
import FeedbackDashboard from '@/components/FeedbackDashboard';
import LoadingSpinner from '@/components/LoadingSpinner';
import type { AppState, EvaluationResponse } from '@/types';

type Stage = 'topic' | 'recording' | 'feedback';

const SAMPLE_TOPICS = [
  'Describe your ideal vacation and why.',
  'What is the most important skill for success in the modern workplace?',
  'Discuss the impact of social media on society.',
  'How do you handle stress and challenges in your daily life?',
  'What does teamwork mean to you?',
  'Describe a time you overcame a significant challenge.',
  'How do you stay motivated to achieve your goals?',
  'What role does technology play in education?',
  'Discuss the importance of work-life balance.',
  'How do you approach learning new skills?',
  'What are your career aspirations and why?',
  'Discuss the importance of continuous learning.',
  'How do you define success?',
  'What makes a good leader?',
  'Describe your favorite book or movie and why.',
];

export default function Home() {
  const [stage, setStage] = useState<Stage>('topic');
  const [mounted, setMounted] = useState(false);
  const [state, setState] = useState<AppState>({
    topic: null,
    transcript: null,
    evaluation: null,
    isLoading: false,
    error: null,
  });

  // Generate topic only after client-side hydration is complete
  useEffect(() => {
    setMounted(true);
    generateTopic();
  }, []);

  const generateTopic = () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      // Select random topic on client side only
      const randomTopic = SAMPLE_TOPICS[Math.floor(Math.random() * SAMPLE_TOPICS.length)];

      setState((prev) => ({
        ...prev,
        topic: randomTopic,
        isLoading: false,
      }));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate topic';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
        isLoading: false,
      }));
    }
  };

  const handleTranscriptReady = async (transcript: string) => {
    setState((prev) => ({
      ...prev,
      transcript,
      isLoading: true,
      error: null,
    }));

    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Evaluation failed');
      }

      const evaluation: EvaluationResponse = await response.json();

      setState((prev) => ({
        ...prev,
        evaluation,
        isLoading: false,
      }));

      setStage('feedback');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Evaluation failed';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  };

  const handleReset = () => {
    setState({
      topic: null,
      transcript: null,
      evaluation: null,
      isLoading: false,
      error: null,
    });
    setStage('topic');
    generateTopic();
  };

  const handleContinueFromTopic = () => {
    setStage('recording');
  };

  // Don't render until client hydration is complete
  if (!mounted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 py-8">
        <div className="container-main">
          <LoadingSpinner message="Initializing..." />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 py-8">
      <div className="container-main">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white text-center mb-2">🎤 English Fluency Lab</h1>
          <p className="text-blue-100 text-center">Master English through AI-powered feedback</p>
        </div>

        {/* Error Display */}
        {state.error && (
          <div className="max-w-2xl mx-auto bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
            <p className="font-semibold">⚠️ Error</p>
            <p>{state.error}</p>
          </div>
        )}

        {/* Content Stages */}
        {state.isLoading && stage !== 'feedback' ? (
          <LoadingSpinner
            message={
              stage === 'topic'
                ? 'Generating your topic...'
                : stage === 'recording'
                  ? 'Processing your speech...'
                  : 'Loading...'
            }
          />
        ) : stage === 'topic' ? (
          <TopicScreen
            topic={state.topic}
            isLoading={state.isLoading}
            onContinue={handleContinueFromTopic}
          />
        ) : stage === 'recording' ? (
          <AudioRecorder
            onTranscriptReady={handleTranscriptReady}
            isLoading={state.isLoading}
          />
        ) : state.evaluation ? (
          <FeedbackDashboard
            transcript={state.transcript || ''}
            evaluation={state.evaluation}
            onReset={handleReset}
          />
        ) : null}

        {/* Footer */}
        <div className="mt-12 text-center text-blue-100 text-sm">
          <p>💡 Tip: Practice regularly to improve your English fluency and communication skills!</p>
        </div>
      </div>
    </main>
  );
}
