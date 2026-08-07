import type { PageIntro } from "@/lib/pages";

type PageCardProps = PageIntro & {
  eyebrow?: string;
};

export function PageCard({ title, description, eyebrow }: PageCardProps) {
  return (
    <section className="rounded-3xl border border-line bg-paper p-6 shadow-soft sm:p-10">
      {eyebrow ? (
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-moss">
          {eyebrow}
        </p>
      ) : null}
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 text-base leading-7 text-moss sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
