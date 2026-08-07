type KpiCardProps = {
  label: string;
  value: string;
  description: string;
};

export function KpiCard({ label, value, description }: KpiCardProps) {
  return (
    <article className="rounded-[1.75rem] border border-slate-200 bg-white/94 p-6 shadow-sm">
      <p className="text-sm font-bold text-slate-500">{label}</p>
      <p className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
        {value}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}
