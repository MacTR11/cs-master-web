export default function BinaryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        {/* Breadcrumb */}
        <div className="mb-6 text-xs text-slate-400">
          <span className="text-slate-500">Home</span> <span className="mx-1">/</span>{" "}
          <span className="text-slate-300">GCSE / A-level</span> <span className="mx-1">/</span>{" "}
          <span className="text-sky-300">Binary</span>
        </div>

        {/* Header */}
        <header className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300">
            Number systems
          </p>
          <h1 className="mb-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Binary, Denary & Hex
          </h1>
          <p className="max-w-2xl text-sm md:text-base text-slate-300">
            Master binary conversions, addition, subtraction, two’s complement, and
            hexadecimal. These are high-yield topics for both GCSE and A-level
            exams, and they&apos;re very trainable with practice.
          </p>
        </header>

        {/* Key skills */}
        <section className="mb-10">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">
            Key skills checklist
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Denary ↔ binary",
                desc: "Convert using place values (128, 64, 32, 16, 8, 4, 2, 1).",
              },
              {
                title: "Binary addition",
                desc: "Add two binary numbers and detect overflow.",
              },
              {
                title: "Binary subtraction",
                desc: "Subtract with borrowing or using two’s complement.",
              },
              {
                title: "Two’s complement",
                desc: "Represent negative numbers and interpret the MSB.",
              },
              {
                title: "Hexadecimal",
                desc: "Convert between hex and binary, and explain why hex is used.",
              },
              {
                title: "Exam questions",
                desc: "Show workings clearly to earn method marks.",
              },
            ].map((card) => (
              <article
                key={card.title}
                className="group rounded-3xl border border-slate-800 bg-slate-900/40 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.75)] hover:border-slate-600 hover:bg-slate-900/70 transition"
              >
                <h3 className="mb-1 text-sm font-semibold">{card.title}</h3>
                <p className="text-xs text-slate-400">{card.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Worked example */}
        <section className="mb-10 rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">
            Worked example: binary addition
          </h2>
          <p className="mb-3 text-sm text-slate-300">
            Add{" "}
            <span className="font-mono text-xs bg-slate-800/80 px-1.5 py-0.5 rounded">
              01010110
            </span>{" "}
            and{" "}
            <span className="font-mono text-xs bg-slate-800/80 px-1.5 py-0.5 rounded">
              00111001
            </span>
            .
          </p>
          <p className="mb-2 text-sm text-slate-300">
            Work from right to left, remembering:
          </p>
          <ul className="mb-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
            <li>0 + 0 = 0</li>
            <li>0 + 1 = 1</li>
            <li>1 + 1 = 0 (carry 1)</li>
            <li>1 + 1 + 1 = 1 (carry 1)</li>
          </ul>
          <p className="text-xs text-slate-400">
            If there is a carry out of the most significant bit, you have{" "}
            <span className="font-semibold">overflow</span> (the result cannot be
            represented in the given number of bits).
          </p>
        </section>

        {/* Mini topic homepage: tools */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">Revision tools</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/binary/visualiser" className="text-sky-300 font-semibold">Binary visualiser</a> — practise conversions and 8-bit addition.
            </li>
            <li>
              <a href="/binary/exercises" className="text-sky-300 font-semibold">Worked examples</a> — step-by-step binary arithmetic.
            </li>
            <li>
              <a href="/binary/notes" className="text-sky-300 font-semibold">Notes & tips</a> — two's complement and overflow explained.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
