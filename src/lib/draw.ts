import type { Assignment, Challenge, ChallengeSnapshot, DailyDraw, Person, Settings } from "../types";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function toSnapshot(c: Challenge): ChallengeSnapshot {
  return { id: c.id, text: c.text, category: c.category };
}

/**
 * Picks `count` challenges for one person out of a shared shuffled pool.
 * When avoidSameDayRepeats is on, the pool is consumed without replacement across
 * the whole draw first; only once exhausted does it start reusing challenges,
 * so repeats only happen when the active pool is smaller than what's needed.
 */
export function drawToday(
  people: Person[],
  activeChallenges: Challenge[],
  settings: Settings,
  date: string
): DailyDraw {
  const perPerson = Math.max(1, settings.challengesPerPerson);
  const assignments: Assignment[] = [];

  if (people.length === 0 || activeChallenges.length === 0) {
    return { date, assignments: [], drawnAt: Date.now() };
  }

  let sharedPool = shuffle(activeChallenges);
  let cursor = 0;

  const nextChallenge = (excludeIds: Set<string>): Challenge => {
    if (settings.avoidSameDayRepeats) {
      for (let tries = 0; tries < sharedPool.length; tries++) {
        if (cursor >= sharedPool.length) {
          sharedPool = shuffle(activeChallenges);
          cursor = 0;
        }
        const candidate = sharedPool[cursor];
        cursor++;
        if (!excludeIds.has(candidate.id) || activeChallenges.length <= excludeIds.size) {
          return candidate;
        }
      }
    }
    // fallback: pure random pick, only blocked by this person's own duplicates
    const pool = activeChallenges.filter((c) => !excludeIds.has(c.id));
    const from = pool.length > 0 ? pool : activeChallenges;
    return from[Math.floor(Math.random() * from.length)];
  };

  for (const person of people) {
    const chosen: Challenge[] = [];
    const usedByPerson = new Set<string>();
    for (let i = 0; i < perPerson; i++) {
      const c = nextChallenge(usedByPerson);
      chosen.push(c);
      usedByPerson.add(c.id);
    }
    assignments.push({
      personId: person.id,
      personName: person.name,
      personColor: person.color,
      items: chosen.map((c) => ({ challenge: toSnapshot(c), done: false, doneAt: null })),
    });
  }

  return { date, assignments, drawnAt: Date.now() };
}

/** Builds a long, shuffled reel strip ending exactly on `target`, for the spin animation. */
export function buildReelStrip(target: Challenge, pool: Challenge[], length = 22): Challenge[] {
  const decoysSource = pool.filter((c) => c.id !== target.id);
  const strip: Challenge[] = [];
  if (decoysSource.length === 0) {
    for (let i = 0; i < length - 1; i++) strip.push(target);
  } else {
    let bag = shuffle(decoysSource);
    while (strip.length < length - 1) {
      if (bag.length === 0) bag = shuffle(decoysSource);
      strip.push(bag.pop()!);
    }
  }
  strip.push(target);
  return strip;
}
