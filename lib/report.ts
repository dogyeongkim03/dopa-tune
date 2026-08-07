import type { FocusSession, ReportSummary, SoundType } from "@/types";

function average(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  return Math.round((total / values.length) * 10) / 10;
}

function sortByNewest(sessions: FocusSession[]): FocusSession[] {
  return [...sessions].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

function getBestSound(sessions: FocusSession[]): SoundType | null {
  if (sessions.length === 0) {
    return null;
  }

  const grouped = sessions.reduce<
    Partial<Record<SoundType, { count: number; focusRatings: number[] }>>
  >((groups, session) => {
    const current = groups[session.recommendedSound] ?? {
      count: 0,
      focusRatings: [],
    };

    groups[session.recommendedSound] = {
      count: current.count + 1,
      focusRatings:
        typeof session.focusRating === "number"
          ? [...current.focusRatings, session.focusRating]
          : current.focusRatings,
    };

    return groups;
  }, {});

  const entries = Object.entries(grouped) as Array<
    [SoundType, { count: number; focusRatings: number[] }]
  >;

  const hasFocusRatings = entries.some(
    ([, value]) => value.focusRatings.length > 0,
  );

  return entries.sort(([, a], [, b]) => {
    if (hasFocusRatings) {
      const ratingDiff = average(b.focusRatings) - average(a.focusRatings);

      if (ratingDiff !== 0) {
        return ratingDiff;
      }
    }

    return b.count - a.count;
  })[0][0];
}

export function createReportSummary(
  sessions: FocusSession[],
): ReportSummary {
  const sortedSessions = sortByNewest(sessions);

  return {
    totalFocusMinutes: sessions.reduce(
      (sum, session) => sum + Math.max(0, session.actualMinutes),
      0,
    ),
    averageFocusRating: average(
      sessions
        .map((session) => session.focusRating)
        .filter((value): value is number => typeof value === "number"),
    ),
    averageSoundSatisfaction: average(
      sessions
        .map((session) => session.soundSatisfaction)
        .filter((value): value is number => typeof value === "number"),
    ),
    averageDopamineScore: average(
      sessions.map((session) => session.dopamineScore),
    ),
    averageStressScore: average(sessions.map((session) => session.stressScore)),
    bestSound: getBestSound(sessions),
    sessionCount: sessions.length,
    recentSessions: sortedSessions.slice(0, 5),
  };
}
