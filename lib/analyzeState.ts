import type {
  AnalysisResult,
  CheckInData,
  EmotionColor,
  GoalType,
} from "@/types";
import { getSoundLabel, recommendSound } from "@/lib/recommendSound";

type ScoreSet = {
  stressScore: number;
  dopamineScore: number;
  focusReadiness: number;
};

const colorScoreAdjustments: Record<EmotionColor, Partial<ScoreSet>> = {
  red: {
    stressScore: 25,
    dopamineScore: 10,
    focusReadiness: -10,
  },
  blue: {
    stressScore: -10,
    focusReadiness: 10,
  },
  yellow: {
    dopamineScore: 20,
    focusReadiness: -5,
  },
  gray: {
    stressScore: 10,
    focusReadiness: -25,
  },
  green: {
    stressScore: -5,
    focusReadiness: 15,
  },
  purple: {
    stressScore: 10,
    dopamineScore: 10,
  },
};

const goalScoreAdjustments: Record<GoalType, Partial<ScoreSet>> = {
  study: {
    focusReadiness: 5,
  },
  coding: {
    dopamineScore: -5,
  },
  writing: {
    stressScore: -5,
  },
  work: {
    stressScore: 5,
  },
  rest: {
    stressScore: -10,
  },
};

const textRules: Array<{
  keywords: string[];
  adjustment: Partial<ScoreSet>;
}> = [
  {
    keywords: ["쇼츠", "유튜브", "릴스", "틱톡", "sns", "인스타", "게임", "자극"],
    adjustment: {
      dopamineScore: 30,
      focusReadiness: -15,
    },
  },
  {
    keywords: ["불안", "초조", "압박", "스트레스", "걱정", "긴장"],
    adjustment: {
      stressScore: 25,
      focusReadiness: -10,
    },
  },
  {
    keywords: ["피곤", "졸림", "무기력", "지침", "번아웃"],
    adjustment: {
      stressScore: 10,
      focusReadiness: -25,
    },
  },
  {
    keywords: ["집중 안", "산만", "딴짓", "미루", "하기 싫"],
    adjustment: {
      dopamineScore: 15,
      focusReadiness: -20,
    },
  },
  {
    keywords: ["괜찮", "차분", "준비", "할 수"],
    adjustment: {
      stressScore: -10,
      focusReadiness: 10,
    },
  },
];

function applyAdjustment(scores: ScoreSet, adjustment: Partial<ScoreSet>): ScoreSet {
  return {
    stressScore: scores.stressScore + (adjustment.stressScore ?? 0),
    dopamineScore: scores.dopamineScore + (adjustment.dopamineScore ?? 0),
    focusReadiness: scores.focusReadiness + (adjustment.focusReadiness ?? 0),
  };
}

function clampScore(score: number): number {
  return Math.min(100, Math.max(0, score));
}

function clampScores(scores: ScoreSet): ScoreSet {
  return {
    stressScore: clampScore(scores.stressScore),
    dopamineScore: clampScore(scores.dopamineScore),
    focusReadiness: clampScore(scores.focusReadiness),
  };
}

function includesAnyKeyword(text: string, keywords: string[]): boolean {
  return keywords.some((keyword) => text.includes(keyword));
}

function buildStateSummary({
  stressScore,
  dopamineScore,
  focusReadiness,
}: ScoreSet): string {
  if (dopamineScore >= 75) {
    return "입력 내용을 기준으로 보면, 현재는 자극에 많이 노출되어 집중 전환이 느려질 수 있는 경향이 있습니다.";
  }

  if (stressScore >= 70) {
    return "입력 내용을 기준으로 보면, 현재는 긴장감과 부담이 비교적 높은 경향이 있습니다.";
  }

  if (focusReadiness <= 40) {
    return "입력 내용을 기준으로 보면, 현재는 바로 몰입하기보다 진입 장벽을 낮추는 준비가 필요한 경향이 있습니다.";
  }

  if (focusReadiness >= 70) {
    return "입력 내용을 기준으로 보면, 현재는 차분하게 집중을 시작하기 좋은 경향이 있습니다.";
  }

  return "입력 내용을 기준으로 보면, 현재는 짧은 정리 시간을 거친 뒤 집중을 시작하기 적절한 경향이 있습니다.";
}

function buildRecommendationReason(scores: ScoreSet, soundLabel: string): string {
  const { stressScore, dopamineScore, focusReadiness } = scores;

  if (dopamineScore >= 80) {
    return `도파민 과부하 지수가 높게 나타나 ${soundLabel}로 자극감을 낮추는 방향을 추천합니다.`;
  }

  if (stressScore >= 75) {
    return `스트레스 지수가 높게 나타나 ${soundLabel}로 긴장감을 완화하는 방향을 추천합니다.`;
  }

  if (focusReadiness <= 35) {
    return `집중 준비도가 낮게 나타나 ${soundLabel}로 부드럽게 몰입을 시작하는 방향을 추천합니다.`;
  }

  if (focusReadiness >= 70 && stressScore <= 35) {
    return `집중 준비도가 안정적으로 나타나 ${soundLabel}로 현재 흐름을 유지하는 방향을 추천합니다.`;
  }

  return `현재 점수 균형을 기준으로 ${soundLabel}가 부담 없이 집중을 시작하기에 적절해 보입니다.`;
}

function buildFocusStrategy({
  stressScore,
  dopamineScore,
  focusReadiness,
}: ScoreSet): string {
  if (dopamineScore >= 75) {
    return "시작 전 5분 동안 화면 전환을 줄이고, 한 가지 작업 탭만 남긴 뒤 짧은 집중 세션으로 들어가 보세요.";
  }

  if (stressScore >= 70) {
    return "처음 3분은 호흡을 고르며 해야 할 일을 한 문장으로 정리하고, 가장 작은 단위의 작업부터 시작해 보세요.";
  }

  if (focusReadiness <= 40) {
    return "목표를 크게 잡기보다 10분 안에 끝낼 수 있는 첫 행동 하나만 정해서 진입 부담을 낮춰 보세요.";
  }

  return "현재 흐름을 살려 알림을 줄이고, 정해둔 시간 동안 한 가지 작업만 유지해 보세요.";
}

export function analyzeState(checkInData: CheckInData): AnalysisResult {
  let scores: ScoreSet = {
    stressScore: 40,
    dopamineScore: 40,
    focusReadiness: 60,
  };

  scores = applyAdjustment(
    scores,
    colorScoreAdjustments[checkInData.selectedColor],
  );

  const normalizedStateText = checkInData.stateText.toLowerCase();

  textRules.forEach(({ keywords, adjustment }) => {
    if (includesAnyKeyword(normalizedStateText, keywords)) {
      scores = applyAdjustment(scores, adjustment);
    }
  });

  scores = applyAdjustment(scores, goalScoreAdjustments[checkInData.goal]);
  scores = clampScores(scores);

  const recommendedSound = recommendSound({
    stressScore: scores.stressScore,
    dopamineScore: scores.dopamineScore,
    focusReadiness: scores.focusReadiness,
    goal: checkInData.goal,
  });
  const soundLabel = getSoundLabel(recommendedSound);

  return {
    ...scores,
    stateSummary: buildStateSummary(scores),
    recommendedSound,
    recommendationReason: buildRecommendationReason(scores, soundLabel),
    focusStrategy: buildFocusStrategy(scores),
  };
}
