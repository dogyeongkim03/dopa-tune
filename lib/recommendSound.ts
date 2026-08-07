import type { GoalType, SoundType } from "@/types";

type RecommendSoundParams = {
  stressScore: number;
  dopamineScore: number;
  focusReadiness: number;
  goal: GoalType;
};

const soundLabels: Record<SoundType, string> = {
  white_noise: "화이트 노이즈",
  pink_noise: "핑크 노이즈",
  brown_noise: "브라운 노이즈",
  rain: "빗소리",
  forest: "숲소리",
  ambient_pad: "앰비언트 패드",
  keyboard_ambience: "키보드 앰비언스",
  soft_pulse: "소프트 펄스",
};

export function recommendSound({
  stressScore,
  dopamineScore,
  focusReadiness,
  goal,
}: RecommendSoundParams): SoundType {
  if (dopamineScore >= 80) {
    return "brown_noise";
  }

  if (stressScore >= 75) {
    return "rain";
  }

  if (focusReadiness <= 35) {
    return "pink_noise";
  }

  if (goal === "coding") {
    return "keyboard_ambience";
  }

  if (goal === "writing") {
    return "rain";
  }

  if (goal === "rest") {
    return "forest";
  }

  if (stressScore <= 35 && focusReadiness >= 70) {
    return "ambient_pad";
  }

  return "white_noise";
}

export function getSoundLabel(sound: SoundType): string {
  return soundLabels[sound];
}
