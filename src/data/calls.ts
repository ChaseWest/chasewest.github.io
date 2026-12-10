/**
 * Calls: public predictions with a probability, graded when they resolve.
 * The home page shows a "Calls" section only when this list has entries.
 *
 * Add one like:
 * { question: '...', yes: 70, made: '2026-12-10', resolves: 'End of 2027', topic: 'Markets' }
 * and set `result: 'yes' | 'no'` once it resolves.
 */
export interface Call {
  question: string;
  /** Your probability that it resolves YES, 0-100. */
  yes: number;
  made: string; // ISO date
  resolves: string; // free text, e.g. "End of 2027"
  topic: string;
  result?: 'yes' | 'no';
}

export const calls: Call[] = [];
