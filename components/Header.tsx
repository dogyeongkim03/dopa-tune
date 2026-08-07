import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/check-in", label: "New Session" },
  { href: "/report", label: "Report" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/82 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet text-sm font-bold text-white shadow-soft">
            DT
          </span>
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-950">
              Dopa Tune
            </p>
            <p className="text-sm text-slate-500">AI focus sound studio</p>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="flex flex-wrap gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
