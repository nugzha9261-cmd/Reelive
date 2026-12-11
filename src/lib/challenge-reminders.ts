/** Rules for the 60-Day Lifestyle Challenge journey and its daily reminders. */

export const CHALLENGE_TYPE = 'challenge60';
export const CHALLENGE_DAYS = 60;
/** How many days ahead reminders are scheduled; iOS keeps at most 64 pending. */
export const CHALLENGE_LOOKAHEAD_DAYS = 7;

export interface ChallengeSlot {
  key: 'meal' | 'workout' | 'body';
  hour: number;
  minute: number;
  title: string;
  body: (day: number) => string;
}

/** The three clips a challenger records each day, in order. */
export const CHALLENGE_SLOTS: ChallengeSlot[] = [
  {
    key: 'meal',
    hour: 13,
    minute: 30,
    title: 'Today\'s healthy meal 🥗',
    body: (day) => `Day ${day} of 60: you haven't recorded your meal yet. Capture what's on your plate.`,
  },
  {
    key: 'workout',
    hour: 18,
    minute: 30,
    title: 'Workout not recorded yet 🏋️',
    body: (day) => `Day ${day} of 60: you forgot to record your workout today. A few seconds is all it takes.`,
  },
  {
    key: 'body',
    hour: 21,
    minute: 0,
    title: 'After-workout full body video 🎥',
    body: (day) => `Day ${day} of 60: record your full body video before the day ends, so you can see the change on Day 60.`,
  },
];

export interface ChallengeReminder {
  at: Date;
  day: number;
  slot: ChallengeSlot;
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Day 1 is the day the challenge was created. */
export function challengeDayNumber(createdAt: Date, on: Date): number {
  const ms = startOfDay(on).getTime() - startOfDay(createdAt).getTime();
  return Math.round(ms / 86400000) + 1;
}

/**
 * Reminders to schedule from `now`: three a day, only within the 60 days,
 * none in the past, and today's are dropped one by one as clips are recorded.
 */
export function buildChallengeReminders(
  createdAt: Date,
  now: Date,
  clipsRecordedToday: number,
): ChallengeReminder[] {
  const reminders: ChallengeReminder[] = [];
  const today = startOfDay(now);

  for (let offset = 0; offset < CHALLENGE_LOOKAHEAD_DAYS; offset++) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    const day = challengeDayNumber(createdAt, date);
    if (day < 1 || day > CHALLENGE_DAYS) continue;

    CHALLENGE_SLOTS.forEach((slot, index) => {
      if (offset === 0 && index < clipsRecordedToday) return;
      const at = new Date(date.getFullYear(), date.getMonth(), date.getDate(), slot.hour, slot.minute);
      if (at.getTime() <= now.getTime()) return;
      reminders.push({ at, day, slot });
    });
  }
  return reminders;
}
