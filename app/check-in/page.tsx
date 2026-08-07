import { CheckInForm } from "@/components/CheckInForm";

export default function CheckInPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-[2rem] border border-white/70 bg-white/88 p-6 shadow-card backdrop-blur sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-500">
          Check-in
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          지금의 상태를 입력해 주세요
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          감정 색상, 상태 텍스트, 목표, 집중 시간을 바탕으로 다음 단계에서
          집중 준비도를 분석합니다.
        </p>
      </section>

      <CheckInForm />
    </div>
  );
}
