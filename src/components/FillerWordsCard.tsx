'use client';

import type { FillerWordsAnalysis } from '@/types';

interface FillerWordsCardProps {
  analysis: FillerWordsAnalysis;
}

const FILLER_WORDS = ['um', 'ah', 'like', 'youKnow', 'basicallly'] as const;

export default function FillerWordsCard({ analysis }: FillerWordsCardProps) {
  const fillerEntries = FILLER_WORDS.map((word) => ({
    label: word === 'youKnow' ? 'you know' : word,
    count: analysis[word] as number,
  }));

  const hasFillers = analysis.total > 0;
  const quality =
    analysis.total === 0
      ? '🌟 Excellent'
      : analysis.total <= 3
        ? '✓ Good'
        : analysis.total <= 8
          ? '⚠ Fair'
          : '📌 Needs Improvement';

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-purple-600 mb-4">🎯 Filler Words Analysis</h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {fillerEntries.map(({ label, count }) => (
          <div key={label} className="bg-purple-50 rounded-lg p-4 text-center border border-purple-200">
            <p className="text-2xl font-bold text-purple-600">{count}</p>
            <p className="text-sm font-semibold text-gray-600 capitalize">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="font-semibold text-gray-800">Total Filler Words:</p>
          <p className="text-3xl font-bold text-purple-600">{analysis.total}</p>
        </div>
        <p className="text-lg font-semibold text-purple-700">{quality}</p>
      </div>

      {hasFillers && (
        <div className="mt-4 p-3 bg-amber-50 rounded border border-amber-200">
          <p className="text-sm text-gray-700">
            💡 <strong>Tip:</strong> Try to minimize filler words by pausing briefly or taking a breath
            instead. This improves clarity and professionalism.
          </p>
        </div>
      )}
    </div>
  );
}
