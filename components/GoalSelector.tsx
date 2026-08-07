import type { GoalType } from "@/types";

type GoalSelectorProps = {
  value: GoalType | null;
  onChange: (goal: GoalType) => void;
};

const goalOptions: Array<{
  value: GoalType;
  label: string;
  description: string;
}> = [
  { value: "study", label: "공부", description: "개념 정리와 암기" },
  { value: "coding", label: "코딩", description: "구현과 디버깅" },
  { value: "writing", label: "글쓰기", description: "문장과 구조화" },
  { value: "work", label: "업무", description: "처리와 실행" },
  { value: "rest", label: "휴식", description: "회복과 안정" },
];

export function GoalSelector({ value, onChange }: GoalSelectorProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {goalOptions.map((option) => {
        const isSelected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`min-h-24 rounded-2xl border px-4 py-4 text-left transition ${
              isSelected
                ? "border-indigo-200 bg-indigo-600 text-white shadow-soft"
                : "border-slate-200 bg-white text-slate-900 hover:border-indigo-200 hover:bg-indigo-50"
            }`}
            aria-pressed={isSelected}
          >
            <span className="block text-base font-bold">{option.label}</span>
            <span
              className={`mt-2 block text-sm ${
                isSelected ? "text-indigo-100" : "text-slate-500"
              }`}
            >
              {option.description}
            </span>
          </button>
        );
      })}
    </div>
  );
}
