'use client';

import { useEffect, useState } from 'react';

interface ResilienceScoreCardProps {
  score: number;
  breakdown: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
}

function getScoreColor(score: number): string {
  if (score < 40) return 'text-red-600';
  if (score < 70) return 'text-amber-600';
  return 'text-green-600';
}

function getScoreLabel(score: number): string {
  if (score < 40) return 'Kém';
  if (score < 70) return 'Trung bình';
  return 'Tốt';
}

export function ResilienceScoreCard({ score, breakdown }: ResilienceScoreCardProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    // Animate score
    const duration = 1000;
    const steps = 30;
    const increment = score / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.round(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [score]);

  // Conic gradient for gauge
  const percentage = displayScore;
  const gradient = `conic-gradient(
    ${score < 40 ? '#ef4444' : score < 70 ? '#f59e0b' : '#22c55e'} ${percentage * 3.6}deg,
    #e2e8f0 ${percentage * 3.6}deg
  )`;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Gauge */}
      <div
        className="relative flex h-32 w-32 items-center justify-center rounded-full"
        style={{ background: gradient }}
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white">
          <div className="text-center">
            <span className={`text-3xl font-bold ${getScoreColor(displayScore)}`}>
              {displayScore}
            </span>
            <span className="block text-xs text-slate-500">/100</span>
          </div>
        </div>
      </div>

      {/* Label */}
      <div className="text-center">
        <p className={`text-sm font-semibold ${getScoreColor(score)}`}>
          {getScoreLabel(score)}
        </p>
        <p className="text-xs text-slate-500">Resilience Score</p>
      </div>

      {/* Breakdown */}
      <div className="grid w-full grid-cols-2 gap-2">
        <div className="flex items-center justify-between rounded-lg bg-red-50 px-3 py-1.5">
          <span className="text-xs text-red-700">Critical</span>
          <span className="text-sm font-bold text-red-700">{breakdown.critical}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-orange-50 px-3 py-1.5">
          <span className="text-xs text-orange-700">High</span>
          <span className="text-sm font-bold text-orange-700">{breakdown.high}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-yellow-50 px-3 py-1.5">
          <span className="text-xs text-yellow-700">Medium</span>
          <span className="text-sm font-bold text-yellow-700">{breakdown.medium}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-blue-50 px-3 py-1.5">
          <span className="text-xs text-blue-700">Low</span>
          <span className="text-sm font-bold text-blue-700">{breakdown.low}</span>
        </div>
      </div>
    </div>
  );
}
