export interface GrammarMistake {
  original: string;
  corrected: string;
  explanation: string;
}

export interface VocabularyEnhancement {
  basic: string;
  advanced: string;
  context: string;
}

export interface FillerWordsAnalysis {
  um: number;
  ah: number;
  like: number;
  youKnow: number;
  basicallly: number;
  total: number;
}

export interface FluentyScore {
  score: number;
  feedback: string;
}

export interface EvaluationResponse {
  grammarMistakes: GrammarMistake[];
  vocabularyEnhancements: VocabularyEnhancement[];
  fillerWords: FillerWordsAnalysis;
  fluencyScore: FluentyScore;
}

export interface AppState {
  topic: string | null;
  transcript: string | null;
  evaluation: EvaluationResponse | null;
  isLoading: boolean;
  error: string | null;
}
