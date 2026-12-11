import { CHALLENGE_DAYS, challengeDayNumber } from './challenge-reminders';

/** Progress is based on actual recording days, not merely elapsed time. */
export function challengeProgress(createdAt: string, captures: string[], now = new Date()) {
  const start = new Date(createdAt);
  const elapsedDay = challengeDayNumber(start, now);
  const recordedDays = new Set(captures.map(value => challengeDayNumber(start, new Date(value)))
    .filter(day => day >= 1 && day <= CHALLENGE_DAYS && day <= elapsedDay));
  const todayClips = captures.filter(value => challengeDayNumber(start, new Date(value)) === elapsedDay).length;
  let cursor = recordedDays.has(elapsedDay) ? elapsedDay : elapsedDay - 1;
  let streak = 0;
  while (recordedDays.has(cursor)) { streak++; cursor--; }
  return {
    day: Math.max(1, Math.min(CHALLENGE_DAYS, elapsedDay)),
    ended: elapsedDay > CHALLENGE_DAYS,
    recordedDays: recordedDays.size,
    percent: Math.round(recordedDays.size / CHALLENGE_DAYS * 100),
    todayClips: Math.min(3, todayClips),
    streak,
  };
}