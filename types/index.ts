export type EmotionColor =
  | "red"
  | "blue"
  | "yellow"
  | "gray"
  | "green"
  | "purple";

export type GoalType = "study" | "coding" | "writing" | "work" | "rest";

export type SoundType =
  | "white_noise"
  | "pink_noise"
  | "brown_noise"
  | "rain"
  | "forest"
  | "ambient_pad"
  | "keyboard_ambience"
  | "soft_pulse";

export type FatigueChange = "decreased" | "same" | "increased";

export type FocusMetricKey =
  | "stressIndex"
  | "dopamineOverloadIndex"
  | "focusReadiness";

export type CheckInData = {
  selectedColor: EmotionColor;
  stateText: string;
  goal: GoalType;
  focusMinutes: number;
  createdAt: string;
};

export type AnalysisResult = {
  stressScore: number;
  dopamineScore: number;
  focusReadiness: number;
  stateSummary: string;
  recommendedSound: SoundType;
  recommendationReason: string;
  focusStrategy: string;
};

export type FocusSession = {
  id: string;
  userId?: string;
  selectedColor: EmotionColor;
  stateText: string;
  goal: GoalType;
  stressScore: number;
  dopamineScore: number;
  focusReadiness: number;
  recommendedSound: SoundType;
  recommendationReason: string;
  focusStrategy: string;
  plannedMinutes: number;
  actualMinutes: number;
  interruptedCount: number;
  focusRating?: number;
  fatigueChange?: FatigueChange;
  soundSatisfaction?: number;
  reflection?: string;
  startedAt: string;
  endedAt?: string;
  createdAt: string;
};

export type ReportSummary = {
  totalFocusMinutes: number;
  averageFocusRating: number;
  averageSoundSatisfaction: number;
  averageDopamineScore: number;
  averageStressScore: number;
  bestSound: SoundType | null;
  sessionCount: number;
  recentSessions: FocusSession[];
};
