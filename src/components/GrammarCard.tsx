'use client';

import type { GrammarMistake } from '@/types';

interface GrammarCardProps {
  mistakes: GrammarMistake[];
}

export default function GrammarCard({ mistakes }: GrammarCardProps) {
  if (mistakes.length === 0) {
    return (
      <div className="card">
        <h3 className="text-xl font-bold text-green-600 mb-4">✓ Grammar</h3>
        <p className="text-gray-600">Excellent! No grammar mistakes detected.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-amber-600 mb-4">📝 Grammar Corrections ({mistakes.length})</h3>
      <div className="space-y-4">
        {mistakes.map((mistake, idx) => (
          <div key={idx} className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded">
            <div className="mb-2">
              <p className="text-sm font-semibold text-gray-600">Original:</p>
              <p className="text-amber-700 italic font-mono">\"" {mistake.original}"</p>
            </div>
            <div className="mb-2">
              <p className="text-sm font-semibold text-gray-600">Corrected:</p>
              <p className="text-green-700 font-mono">\"" {mistake.corrected}"</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-600">Explanation:</p>
              <p className="text-gray-700 text-sm">{mistake.explanation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
