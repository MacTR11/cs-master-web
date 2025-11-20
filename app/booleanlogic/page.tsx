export default function BooleanLogicPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        {/* Breadcrumb */}
        <div className="mb-6 text-xs text-slate-400">
          <span className="text-slate-500">Home</span> <span className="mx-1">/</span>{" "}
          <span className="text-slate-300">GCSE / A-level</span> <span className="mx-1">/</span>{" "}
          <span className="text-sky-300">Boolean logic</span>
        </div>

        {/* Header */}
        <header className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300">
            Logic, Gates & Circuits
          </p>
          <h1 className="mb-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Boolean Logic & Logic Gates
          </h1>
          <p className="max-w-2xl text-sm md:text-base text-slate-300">
            Learn how computers make decisions using Boolean expressions and logic
            gates. Practise simplifying expressions, drawing circuits, and building
            truth tables that match exam questions exactly.
          </p>
        </header>

        {/* Core concepts */}
        <section className="mb-10">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">
            Core concepts
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Boolean values",
                desc: "TRUE / FALSE, 1 / 0, and how conditions evaluate in code.",
              },
              {
                title: "Operators",
                desc: "AND, OR, NOT, NAND, NOR, XOR and their symbols.",
              },
              {
                title: "Truth tables",
                desc: "Systematically listing all input combinations and outputs.",
              },
              {
                title: "Logic circuits",
                desc: "Drawing gate diagrams that match a Boolean expression.",
              },
              {
                title: "Simplification",
                desc: "Using algebraic rules (De Morgan’s, absorption, distribution).",
              },
              {
                title: "Exam technique",
                desc: "Common traps, like missing brackets or mis-reading negations.",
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
            Worked example: building a truth table
          </h2>
          <p className="mb-3 text-sm text-slate-300">
            Consider the expression:{" "}
            <span className="font-mono text-xs bg-slate-800/80 px-1.5 py-0.5 rounded">
              (A AND B) OR NOT C
            </span>
          </p>
          <p className="mb-2 text-sm text-slate-300">
            Step 1: list all combinations of A, B, and C (there are 2³ = 8 rows).
          </p>
          <p className="mb-2 text-sm text-slate-300">
            Step 2: calculate the intermediate column{" "}
            <span className="font-mono text-xs">A AND B</span>.
          </p>
          <p className="mb-3 text-sm text-slate-300">
            Step 3: calculate <span className="font-mono text-xs">NOT C</span>, then
            combine with OR.
          </p>
          <p className="text-xs text-slate-400">
            In exams, clearly labelling your intermediate columns can earn method
            marks even if the final outputs have small errors.
          </p>
        </section>

        {/* Mini topic homepage: tools */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">Revision tools</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/booleanlogic/visualiser" className="text-sky-300 font-semibold">Logic visualiser</a> — toggle inputs and view outputs/truth table.
            </li>
            <li>
              <a href="/booleanlogic/simplify" className="text-sky-300 font-semibold">Expression simplifier</a> — practice De Morgan and simplification steps.
            </li>
            <li>
              <a href="/booleanlogic/notes" className="text-sky-300 font-semibold">Notes & examples</a> — worked truth tables and gate diagrams.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
