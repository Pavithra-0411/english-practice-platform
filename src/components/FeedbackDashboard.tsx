'use client';

import { useState } from 'react';
import type { EvaluationResponse } from '@/types';
import GrammarCard from './GrammarCard';
import VocabularyCard from './VocabularyCard';
import FillerWordsCard from './FillerWordsCard';
import FluentyScoreCard from './FluentyScoreCard';

interface FeedbackDashboardProps {
  transcript: string;
  evaluation: EvaluationResponse;
  onReset: () => void;
}

export default function FeedbackDashboard({
  transcript,
  evaluation,
  onReset,
}: FeedbackDashboardProps) {
  const [expandedTranscript, setExpandedTranscript] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">📊 Your Feedback Report</h1>
        <p className="text-gray-600">Detailed analysis of your speech performance</p>
      </div>

      {/* Transcript Section */}
      <div className="card">
        <button
          onClick={() => setExpandedTranscript(!expandedTranscript)}
          className="w-full text-left flex items-center justify-between font-bold text-lg text-gray-800 hover:text-blue-600 transition"
        >
          <span>📄 Your Transcript</span>
          <span className="text-2xl">{expandedTranscript ? '▼' : '▶'}</span>
        </button>

        {expandedTranscript && (
          <div className="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{transcript}</p>
          </div>
        )}
      </div>

      {/* Main Feedback Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GrammarCard mistakes={evaluation.grammarMistakes} />
        <VocabularyCard enhancements={evaluation.vocabularyEnhancements} />
        <div className="lg:col-span-2">
          <FillerWordsCard analysis={evaluation.fillerWords} />
        </div>
        <div className="lg:col-span-2">
          <FluentyScoreCard score={evaluation.fluencyScore} />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="card text-center">
        <button
          onClick={onReset}
          className="btn btn-primary text-lg px-8 py-3 hover:scale-105 transition transform"
        >
          🔄 Practice Another Topic
        </button>
        <p className="text-gray-600 mt-3 text-sm">Keep practicing to improve your fluency!</p>
      </div>
    </div>
  );
}
