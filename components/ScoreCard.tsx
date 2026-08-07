type ScoreCardProps = {
  title: string;
  score: number;
  description: string;
  tone?: "indigo" | "teal" | "violet";
};

const toneClassNames = {
  indigo: {
    badge: "bg-indigo-50 text-indigo-700",
    bar: "bg-indigo-500",
  },
  teal: {
    badge: "bg-teal-50 text-teal-700",
    bar: "bg-teal-500",
  },
  violet: {
    badge: "bg-violet-50 text-violet-700",
    bar: "bg-violet-500",
  },
};

export function ScoreCard({
  title,
  score,
  description,
  tone = "indigo",
}: ScoreCardProps) {
  const toneClassName = toneClassNames[tone];

  return (
    <article className="rounded-[1.75rem] border border-slate-200 bg-white/94 p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <p className="text-base font-bold text-slate-950">{title}</p>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${toneClassName.badge}`}
        >
          /100
        </span>
      </div>
      <div className="mt-5 flex items-end gap-2">
        <span className="text-6xl font-bold tracking-tight text-slate-950">
          {score}
        </span>
      </div>
      <div className="mt-5 h-2 rounded-full bg-slate-100">
        <div
          className={`h-2 rounded-full ${toneClassName.bar}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}
