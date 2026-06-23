import { QUESTIONS } from './data';
import { MBTIResult, MBTIType, DimensionBreakdown, QuizAttempt } from './types';

/**
 * Calculates the MBTI type and detailed breakdown based on questions and answers.
 * answers: Record of questionId -> value (-2 to +2)
 * Where -2 = Strong Agree (Left), -1 = Agree (Left), 0 = Neutral, 1 = Disagree (Right), 2 = Strong Disagree (Right)
 */
export function calculateMBTI(answers: Record<number, number>): MBTIResult {
  // Initialize raw scores
  const scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0,
  };

  // Process each answered question
  QUESTIONS.forEach((q) => {
    const val = answers[q.id];
    if (val === undefined || val === 0) return;

    const points = Math.abs(val);

    if (val < 0) {
      // User chose Agree / Strongly Agree (Left)
      if (q.dimension === 'EI') {
        if (q.direction === 1) scores.E += points;
        else scores.I += points;
      } else if (q.dimension === 'SN') {
        if (q.direction === 1) scores.S += points;
        else scores.N += points;
      } else if (q.dimension === 'TF') {
        if (q.direction === 1) scores.T += points;
        else scores.F += points;
      } else if (q.dimension === 'JP') {
        if (q.direction === 1) scores.J += points;
        else scores.P += points;
      }
    } else {
      // User chose Disagree / Strongly Disagree (Right)
      if (q.dimension === 'EI') {
        if (q.direction === 1) scores.I += points;
        else scores.E += points;
      } else if (q.dimension === 'SN') {
        if (q.direction === 1) scores.N += points;
        else scores.S += points;
      } else if (q.dimension === 'TF') {
        if (q.direction === 1) scores.F += points;
        else scores.T += points;
      } else if (q.dimension === 'JP') {
        if (q.direction === 1) scores.P += points;
        else scores.J += points;
      }
    }
  });

  // Helper to make breakdown
  const buildBreakdown = (
    scoreA: number,
    scoreB: number,
    charA: string,
    charB: string
  ): DimensionBreakdown => {
    const total = scoreA + scoreB || 1; // avoid divide by zero
    const percentageA = Math.round((scoreA / total) * 100);
    const percentageB = 100 - percentageA;

    return {
      scoreA,
      scoreB,
      percentageA,
      percentageB,
      dominant: percentageA >= 50 ? charA : charB,
    };
  };

  const EI = buildBreakdown(scores.E, scores.I, 'E', 'I');
  const SN = buildBreakdown(scores.S, scores.N, 'S', 'N');
  const TF = buildBreakdown(scores.T, scores.F, 'T', 'F');
  const JP = buildBreakdown(scores.J, scores.P, 'J', 'P');

  const type = `${EI.dominant}${SN.dominant}${TF.dominant}${JP.dominant}` as MBTIType;

  return {
    type,
    dimensions: {
      EI,
      SN,
      TF,
      JP,
    },
  };
}

// LocalStorage functions
const HISTORY_KEY = 'mbti_quiz_history_v1';

export function getQuizHistory(): QuizAttempt[] {
  try {
    const saved = localStorage.getItem(HISTORY_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Failed to read MBTI history', e);
    return [];
  }
}

export function saveQuizAttempt(type: MBTIType, scores: { EI: number; SN: number; TF: number; JP: number }): QuizAttempt {
  const attempt: QuizAttempt = {
    id: Math.random().toString(36).substring(2, 11),
    timestamp: Date.now(),
    type,
    scores,
  };

  try {
    const history = getQuizHistory();
    history.unshift(attempt); // newest first
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 10))); // keep top 10
  } catch (e) {
    console.error('Failed to save MBTI attempt', e);
  }

  return attempt;
}

export function clearQuizHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (e) {
    console.error('Failed to clear MBTI history', e);
  }
}
