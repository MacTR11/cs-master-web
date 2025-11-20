import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-12">
        {/* Nav */}
        <header className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-2xl bg-slate-100/10 backdrop-blur" />
            <span className="text-sm font-semibold tracking-wide text-slate-200">
              CS Revision
            </span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-slate-300">
            <button className="hover:text-white transition">A-level</button>
            <button className="hover:text-white transition">GCSE</button>
            <button className="rounded-full bg-slate-100 text-slate-900 px-4 py-1.5 text-xs font-semibold shadow-sm hover:bg-white transition">
              Sign in
            </button>
          </nav>
        </header>

        {/* Hero */}
        <section className="mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
            Computer Science Revision
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-50 mb-4">
            A calm, beautifully simple place
            <br />
            to revise algorithms, data structures, and theory.
          </h1>
          <p className="max-w-2xl text-slate-300 text-sm md:text-base mb-8">
            Built for GCSE and A-level students. Clean notes, interactive
            visualisations, and practice questions — all in one distraction-free
            space that feels as polished as your favourite apps.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button className="rounded-full bg-sky-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 hover:bg-sky-300 transition">
              Start revising
            </button>
            <button className="rounded-full border border-slate-600 px-5 py-2 text-sm font-medium text-slate-200 hover:border-slate-400 hover:text-white transition">
              Browse topics
            </button>
          </div>
        </section>

        {/* Topics grid */}
        <section>
  <h2 className="mb-4 text-sm font-semibold text-slate-200">
    Core A-level topics
  </h2>

  <div className="grid gap-4 md:grid-cols-3">
    {[
      {
        title: "Algorithms & Big-O",
        desc: "Sorting, searching, complexity, traces, and more.",
        href: "/algorithms",
      },
      {
        title: "Data structures",
        desc: "Stacks, queues, trees, graphs, hash tables.",
        href: "/datastructures",
      },
      {
        title: "Binary & logic",
        desc: "Binary arithmetic, two’s complement, logic circuits.",
        href: "/binary",
      },
      {
        title: "Hardware & architecture",
        desc: "CPU, pipelining, instruction sets, caches.",
        href: "/hardware", // make later
      },
      {
        title: "Networking & the web",
        desc: "Protocols, layers, IP addressing, security.",
        href: "/networking", // make later
      },
      {
        title: "Programming & paradigms",
        desc: "Procedural, OOP, functional, recursion patterns.",
        href: "/programming", // make later
      },
    ].map((card) => (
      <Link
        key={card.title}
        href={card.href}
        className="group block rounded-3xl border border-slate-800 bg-slate-900/40 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.75)] hover:border-slate-600 hover:bg-slate-900/70 transition"
      >
        <h3 className="text-sm font-semibold text-slate-50 mb-1">
          {card.title}
        </h3>
        <p className="text-xs text-slate-400 mb-3">{card.desc}</p>
        <span className="text-[11px] font-semibold text-sky-300">
          View topic →
        </span>
      </Link>
    ))}
  </div>
</section>

      </div>
    </main>
  );
}
