type RatingSelectorProps = {
  label: string;
  value: number | null;
  onChange: (value: number) => void;
};

const ratingValues = [1, 2, 3, 4, 5];

export function RatingSelector({ label, value, onChange }: RatingSelectorProps) {
  return (
    <fieldset>
      <legend className="text-lg font-bold text-slate-950">{label}</legend>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {ratingValues.map((rating) => {
          const isSelected = value === rating;

          return (
            <button
              key={rating}
              type="button"
              onClick={() => onChange(rating)}
              aria-pressed={isSelected}
              className={`min-h-12 rounded-2xl border text-base font-bold transition ${
                isSelected
                  ? "border-indigo-200 bg-indigo-600 text-white shadow-soft"
                  : "border-slate-200 bg-white text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              }`}
            >
              {rating}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
