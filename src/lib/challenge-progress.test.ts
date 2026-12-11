import { describe, expect, it } from 'vitest';
import { challengeProgress } from './challenge-progress';

const start = new Date(2026, 0, 1, 9).toISOString();
const capture = (day: number) => new Date(2026, 0, day, 12).toISOString();
describe('challenge hub progress', () => {
  it('starts at day one without inventing progress', () => {
    expect(challengeProgress(start, [], new Date(2026, 0, 1))).toMatchObject({ day: 1, percent: 0, streak: 0 });
  });
  it('counts unique recording days rather than number of clips', () => {
    expect(challengeProgress(start, [capture(1), capture(1), capture(2)], new Date(2026, 0, 2, 18)))
      .toMatchObject({ recordedDays: 2, todayClips: 1, streak: 2, percent: 3 });
  });
  it('keeps yesterday’s streak while today is still in progress', () => {
    expect(challengeProgress(start, [capture(1), capture(2)], new Date(2026, 0, 3))).toMatchObject({ streak: 2 });
  });
  it('resets a streak after a missed day', () => {
    expect(challengeProgress(start, [capture(1)], new Date(2026, 0, 3))).toMatchObject({ streak: 0 });
  });
  it('caps the challenge at 60 days and ignores captures outside the challenge', () => {
    const clips = Array.from({ length: 62 }, (_, i) => capture(i));
    expect(challengeProgress(start, clips, new Date(2026, 2, 3)))
      .toMatchObject({ day: 60, ended: true, recordedDays: 60, percent: 100 });
  });
});