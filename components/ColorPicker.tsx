import type { EmotionColor } from "@/types";

type ColorPickerProps = {
  value: EmotionColor | null;
  onChange: (color: EmotionColor) => void;
};

const colorOptions: Array<{
  value: EmotionColor;
  label: string;
  description: string;
  swatchClassName: string;
  selectedClassName: string;
}> = [
  {
    value: "red",
    label: "Red",
    description: "긴장 / 압박",
    swatchClassName: "bg-red-400",
    selectedClassName: "border-red-200 bg-red-50 shadow-card",
  },
  {
    value: "blue",
    label: "Blue",
    description: "차분 / 안정",
    swatchClassName: "bg-blue-400",
    selectedClassName: "border-blue-200 bg-blue-50 shadow-card",
  },
  {
    value: "yellow",
    label: "Yellow",
    description: "자극 / 들뜸",
    swatchClassName: "bg-yellow-300",
    selectedClassName: "border-yellow-200 bg-yellow-50 shadow-card",
  },
  {
    value: "gray",
    label: "Gray",
    description: "피로 / 무기력",
    swatchClassName: "bg-gray-400",
    selectedClassName: "border-slate-300 bg-slate-100 shadow-card",
  },
  {
    value: "green",
    label: "Green",
    description: "회복 / 균형",
    swatchClassName: "bg-emerald-400",
    selectedClassName: "border-emerald-200 bg-emerald-50 shadow-card",
  },
  {
    value: "purple",
    label: "Purple",
    description: "복잡 / 몰입 전",
    swatchClassName: "bg-violet-400",
    selectedClassName: "border-violet-200 bg-violet-50 shadow-card",
  },
];

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {colorOptions.map((option) => {
        const isSelected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`min-h-24 rounded-2xl border p-4 text-left transition ${
              isSelected
                ? option.selectedClassName
                : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/40"
            }`}
            aria-pressed={isSelected}
          >
            <span className="flex items-center gap-3">
              <span
                className={`h-6 w-6 rounded-full border border-black/10 ${option.swatchClassName}`}
              />
              <span className="text-base font-bold text-slate-950">
                {option.label}
              </span>
            </span>
            <span className="mt-3 block text-sm font-medium text-slate-500">
              {option.description}
            </span>
          </button>
        );
      })}
    </div>
  );
}
