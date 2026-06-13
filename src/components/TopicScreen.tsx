'use client';

import { useEffect, useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface TopicScreenProps {
  topic: string | null;
  isLoading: boolean;
  onContinue: () => void;
}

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
];

export default function TopicScreen({ topic, isLoading, onContinue }: TopicScreenProps) {
  const [thinkingTime, setThinkingTime] = useState(60);

  useEffect(() => {
    if (thinkingTime <= 0) return;

    const timer = setInterval(() => {
      setThinkingTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [thinkingTime]);

  if (isLoading) {
    return <LoadingSpinner message="Generating topic for you..." />;
  }

  return (
    <div className="card mx-auto max-w-2xl">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🎯 Your Topic</h1>
        <p className="text-gray-600 mb-6">You have 1 minute to think about your response</p>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 mb-8 border-2 border-blue-200">
          <p className="text-xl text-gray-800 leading-relaxed font-semibold">
            {topic || SAMPLE_TOPICS[Math.floor(Math.random() * SAMPLE_TOPICS.length)]}
          </p>
        </div>

        <div className="flex items-center justify-center mb-8">
          <div className="text-center">
            <div className="text-6xl font-bold text-blue-600 mb-2 font-mono">
              {String(Math.floor(thinkingTime / 60)).padStart(2, '0')}:
              {String(thinkingTime % 60).padStart(2, '0')}
            </div>
            <p className="text-gray-600 font-semibold">Thinking Time Remaining</p>
          </div>
        </div>

        <button
          onClick={onContinue}
          disabled={thinkingTime > 5}
          className={`btn btn-primary text-lg px-8 py-3 ${
            thinkingTime > 5 ? 'btn-disabled' : 'cursor-pointer'
          }`}
        >
          {thinkingTime > 5 ? `Wait... (${thinkingTime}s)` : '✓ Continue to Recording'}
        </button>
      </div>
    </div>
  );
}
