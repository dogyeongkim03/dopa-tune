import { getSoundLabel } from "@/lib/recommendSound";
import type { FocusSession } from "@/types";

type RecentSessionListProps = {
  sessions: FocusSession[];
};

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function RecentSessionList({ sessions }: RecentSessionListProps) {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white/94 p-6 shadow-card sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
            History
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
            최근 세션
          </h2>
        </div>
        <p className="text-sm text-slate-500">최신 기록 5개를 보여줍니다.</p>
      </div>

      <div className="mt-6 space-y-3">
        {sessions.map((session) => (
          <article
            key={session.id}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-base font-bold text-slate-950">
                  {session.goal} · {getSoundLabel(session.recommendedSound)}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {formatDate(session.createdAt)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-sm font-bold text-slate-600">
                <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                  {session.actualMinutes}분
                </span>
                <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                  방해 {session.interruptedCount}회
                </span>
                <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                  집중도 {session.focusRating ?? "-"}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
