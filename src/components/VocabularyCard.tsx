'use client';

import type { VocabularyEnhancement } from '@/types';

interface VocabularyCardProps {
  enhancements: VocabularyEnhancement[];
}

export default function VocabularyCard({ enhancements }: VocabularyCardProps) {
  if (enhancements.length === 0) {
    return (
      <div className="card">
        <h3 className="text-xl font-bold text-blue-600 mb-4">💡 Vocabulary</h3>
        <p className="text-gray-600">Great vocabulary usage! No suggestions at this time.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-blue-600 mb-4">💡 Vocabulary Enhancements ({enhancements.length})</h3>
      <div className="space-y-4">
        {enhancements.map((enhancement, idx) => (
          <div key={idx} className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-sm font-semibold text-gray-600">Basic Word:</p>
                <p className="text-lg font-semibold text-blue-700">{enhancement.basic}</p>
              </div>
              <span className="text-2xl">→</span>
              <div>
                <p className="text-sm font-semibold text-gray-600">Advanced:</p>
                <p className="text-lg font-semibold text-green-600">{enhancement.advanced}</p>
              </div>
            </div>
            <div className="bg-white p-3 rounded mt-3">
              <p className="text-sm font-semibold text-gray-600">Context:</p>
              <p className="text-gray-700 text-sm">{enhancement.context}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
