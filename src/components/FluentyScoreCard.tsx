'use client';

import type { FluentyScore } from '@/types';

interface FluentyScoreCardProps {
  score: FluentyScore;
}

const getScoreColor = (score: number): string => {
  if (score >= 8) return 'text-green-600';
  if (score >= 6) return 'text-blue-600';
  if (score >= 4) return 'text-amber-600';
  return 'text-red-600';
};

const getScoreBgColor = (score: number): string => {
  if (score >= 8) return 'from-green-50 to-emerald-50';
  if (score >= 6) return 'from-blue-50 to-indigo-50';
  if (score >= 4) return 'from-amber-50 to-orange-50';
  return 'from-red-50 to-pink-50';
};

const getScoreLabel = (score: number): string => {
  if (score >= 8) return '🌟 Excellent';
  if (score >= 6) return '✓ Good';
  if (score >= 4) return '⚠ Fair';
  return '📈 Needs Practice';
};

export default function FluentyScoreCard({ score }: FluentyScoreCardProps) {
  const percentage = (score.score / 10) * 100;

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-indigo-600 mb-6 text-center">🏆 Overall Fluency Score</h3>

      {/* Score Circle */}
      <div className={`bg-gradient-to-br ${getScoreBgColor(score.score)} rounded-2xl p-8 mb-6 text-center`}>
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="w-full h-full" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="55" fill="none" stroke="#e5e7eb" strokeWidth="8" />
            <circle
              cx="60"
              cy="60"
              r="55"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray={`${(percentage / 100) * 345.575} 345.575`}
              className={getScoreColor(score.score)}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className={`text-4xl font-bold ${getScoreColor(score.score)}`}>{score.score}</p>
              <p className="text-xs text-gray-600">/10</p>
            </div>
          </div>
        </div>

        <p className={`text-2xl font-bold ${getScoreColor(score.score)} mb-2`}>
          {getScoreLabel(score.score)}
        </p>
        <p className="text-sm font-semibold text-gray-600">{Math.round(percentage)}% Fluency</p>
      </div>

      {/* Feedback */}
      <div className="bg-white rounded-lg p-4 border border-indigo-200">
        <p className="font-semibold text-gray-800 mb-2">📋 Detailed Feedback:</p>
        <p className="text-gray-700 leading-relaxed">{score.feedback}</p>
      </div>

      {/* Recommendations */}
      <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
        <p className="font-semibold text-indigo-900 mb-2">✨ Next Steps:</p>
        <ul className="text-sm text-indigo-800 space-y-1">
          <li>• Review grammar corrections and practice those specific patterns</li>
          <li>• Try to use vocabulary enhancements in your next practice session</li>
          <li>• Practice maintaining fluency by minimizing filler words</li>
          <li>• Record another practice session and track your progress</li>
        </ul>
      </div>
    </div>
  );
}
