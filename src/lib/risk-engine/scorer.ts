import type { Risk } from '@/lib/types';

export interface ScoreResult {
  score: number;
  breakdown: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
}

export function computeResilienceScore(risks: Omit<Risk, 'id'>[]): ScoreResult {
  const breakdown = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };

  for (const risk of risks) {
    if (risk.status === 'mitigated' || risk.status === 'accepted') continue;
    breakdown[risk.severity]++;
  }

  const penalty = breakdown.critical * 15 + breakdown.high * 8 + breakdown.medium * 3 + breakdown.low * 1;
  const score = Math.max(0, 100 - penalty);

  return { score, breakdown };
}
