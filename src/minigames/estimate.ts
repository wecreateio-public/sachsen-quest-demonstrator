export type Band = 'veryClose' | 'close' | 'tooHigh' | 'tooLow';

export function feedback(value: number, answer: number): Band {
  const deviation = Math.abs(value - answer) / answer;
  if (deviation <= 0.1) return 'veryClose';
  if (deviation <= 0.3) return 'close';
  return value > answer ? 'tooHigh' : 'tooLow';
}

/** A whole number from `min` to `max`, else null. */
export function parseEstimate(input: string, min: number, max: number): number | null {
  const value = input.trim();
  if (!/^\d+$/.test(value)) return null;
  const n = Number(value);
  return n >= min && n <= max ? n : null;
}
