import Link from "next/link";
import { FeatureCard } from "@/components/FeatureCard";

const features = [
  {
    icon: "AI",
    title: "AI 상태 분석",
    description:
      "감정 색상과 상태 텍스트를 바탕으로 스트레스, 도파민 과부하, 집중 준비도를 정리합니다.",
  },
  {
    icon: "Hz",
    title: "맞춤형 집중 사운드",
    description:
      "현재 상태와 목표에 맞춰 몰입을 돕는 차분한 사운드를 추천합니다.",
  },
  {
    icon: "R",
    title: "포커스 리포트",
    description:
      "세션 기록을 모아 나에게 잘 맞는 집중 패턴과 사운드를 확인합니다.",
  },
];

const workflow = ["Check-in", "Analysis", "Focus", "Report"];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/86 shadow-card backdrop-blur">
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
          <div className="flex flex-col justify-center">
            <span className="w-fit rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-700">
              AI Productivity Sound App
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
              Dopa Tune
            </h1>
            <p className="mt-5 max-w-3xl text-2xl font-semibold leading-snug text-slate-800 sm:text-4xl">
              자극을 억제하지 않고, 몰입 가능한 상태로 조율하다
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              AI가 현재 상태를 분석하고, 당신에게 맞는 집중 사운드를 추천합니다.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/check-in"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-indigo-600 px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-indigo-700"
              >
                지금 상태 체크하기
              </Link>
              <Link
                href="/report"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                리포트 보기
              </Link>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-teal-50 p-5 shadow-sm">
            <div className="rounded-3xl border border-white bg-white/80 p-5 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
                Today Tune
              </p>
              <div className="mt-6 grid gap-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-semibold text-slate-500">
                    Focus readiness
                  </p>
                  <p className="mt-2 text-4xl font-bold text-slate-950">78</p>
                </div>
                <div className="rounded-2xl border border-teal-100 bg-teal-50 p-4">
                  <p className="text-sm font-semibold text-teal-700">
                    Recommended sound
                  </p>
                  <p className="mt-2 text-2xl font-bold text-slate-950">
                    앰비언트 패드
                  </p>
                </div>
                <div className="rounded-2xl border border-indigo-100 bg-indigo-600 p-4 text-white">
                  <p className="text-sm font-semibold text-indigo-100">
                    Session plan
                  </p>
                  <p className="mt-2 text-2xl font-bold">45분 몰입</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </section>

      <section className="rounded-[2rem] border border-slate-200 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
              Workflow
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
              상태 입력부터 리포트까지 한 흐름으로
            </h2>
          </div>
          <p className="text-sm leading-6 text-slate-500">
            MVP는 핵심 집중 루프를 빠르게 검증하도록 구성했습니다.
          </p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {workflow.map((step, index) => (
            <div
              key={step}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <p className="text-sm font-bold text-indigo-600">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 text-lg font-bold text-slate-950">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
