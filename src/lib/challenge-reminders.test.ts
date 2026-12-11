import { describe, it, expect } from 'vitest';
import { buildChallengeReminders, challengeDayNumber } from './challenge-reminders';

const created = new Date(2026, 0, 1, 9, 0);

describe('60-day challenge reminders', () => {
  it('sends meal, workout and full body reminders each day', () => {
    const r = buildChallengeReminders(created, new Date(2026, 0, 1, 9, 0), 0);
    expect(r.filter((x) => x.day === 1).map((x) => x.slot.key)).toEqual(['meal', 'workout', 'body']);
    expect(r).toHaveLength(21);
  });

  it('drops today\'s reminders as clips are recorded', () => {
    const now = new Date(2026, 0, 1, 9, 0);
    const keys = (n: number) =>
      buildChallengeReminders(created, now, n).filter((x) => x.day === 1).map((x) => x.slot.key);
    expect(keys(1)).toEqual(['workout', 'body']);
    expect(keys(2)).toEqual(['body']);
    expect(keys(3)).toEqual([]);
  });

  it('never schedules a reminder in the past', () => {
    const now = new Date(2026, 0, 1, 19, 0);
    const r = buildChallengeReminders(created, now, 0);
    expect(r.every((x) => x.at.getTime() > now.getTime())).toBe(true);
    expect(r.filter((x) => x.day === 1).map((x) => x.slot.key)).toEqual(['body']);
  });

  it('stops after day 60', () => {
    expect(challengeDayNumber(created, new Date(2026, 2, 1))).toBe(60);
    const r = buildChallengeReminders(created, new Date(2026, 1, 28, 8, 0), 0);
    expect(Math.max(...r.map((x) => x.day))).toBe(60);
    expect(buildChallengeReminders(created, new Date(2026, 2, 2, 8, 0), 0)).toEqual([]);
  });
});
