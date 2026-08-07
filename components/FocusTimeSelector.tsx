type FocusTimeSelectorProps = {
  value: number | null;
  onChange: (minutes: number) => void;
};

const focusTimeOptions = [
  { minutes: 25, label: "가볍게 시작" },
  { minutes: 45, label: "표준 몰입" },
  { minutes: 60, label: "깊은 집중" },
];

export function FocusTimeSelector({
  value,
  onChange,
}: FocusTimeSelectorProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {focusTimeOptions.map((option) => {
        const isSelected = value === option.minutes;

        return (
          <button
            key={option.minutes}
            type="button"
            onClick={() => onChange(option.minutes)}
            className={`rounded-2xl border px-5 py-4 text-left transition ${
              isSelected
                ? "border-teal-200 bg-teal-500 text-white shadow-soft"
                : "border-slate-200 bg-white text-slate-900 hover:border-teal-200 hover:bg-teal-50"
            }`}
            aria-pressed={isSelected}
          >
            <span className="block text-3xl font-bold">
              {option.minutes}분
            </span>
            <span
              className={`mt-2 block text-sm font-semibold ${
                isSelected ? "text-teal-50" : "text-slate-500"
              }`}
            >
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
