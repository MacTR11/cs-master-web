export default function AlgorithmsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        {/* Breadcrumb */}
        <div className="mb-6 text-xs text-slate-400">
          <span className="text-slate-500">Home</span> <span className="mx-1">/</span>{" "}
          <span className="text-slate-300">A-level</span> <span className="mx-1">/</span>{" "}
          <span className="text-sky-300">Algorithms</span>
        </div>

        {/* Header */}
        <header className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300">
            A-Level Computer Science
          </p>
          <h1 className="mb-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Algorithms & Complexity
          </h1>
          <p className="max-w-2xl text-sm md:text-base text-slate-300">
            Learn how to design, trace, and compare algorithms. Explore sorting and
            searching, Big-O notation, and problem-solving patterns that appear again
            and again in exam questions.
          </p>
        </header>

        {/* Key sections */}
        <section className="mb-10">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">
            Topic overview
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Algorithm basics",
                desc: "Inputs, outputs, pre-conditions, post-conditions, and correctness.",
              },
              {
                title: "Tracing & dry-runs",
                desc: "Trace tables, following code line-by-line, spotting logic errors.",
              },
              {
                title: "Searching",
                desc: "Linear vs binary search: when to use each and why it matters.",
              },
              {
                title: "Sorting",
                desc: "Bubble, insertion, merge, quicksort – how they work and compare.",
              },
              {
                title: "Complexity (Big-O)",
                desc: "Time and space complexity, best/average/worst cases.",
              },
              {
                title: "Algorithm design",
                desc: "Decomposition, step-wise refinement, and pseudocode structure.",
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

        {/* Example explanation block */}
        <section className="mb-10 rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">
            Example: Linear vs binary search
          </h2>
          <p className="mb-3 text-sm text-slate-300">
            A <span className="font-semibold">linear search</span> checks each item
            in turn until it finds the target or reaches the end of the list. It
            works on any list, but can be slow for large datasets.
          </p>
          <p className="mb-3 text-sm text-slate-300">
            A <span className="font-semibold">binary search</span> repeatedly halves
            the search space. It is much faster but only works on{" "}
            <span className="font-semibold">sorted</span> lists.
          </p>
          <p className="text-xs text-slate-400">
            Exam tip: a very common question asks you to{" "}
            <span className="font-semibold">compare</span> these two searches in
            terms of performance and pre-conditions.
          </p>
        </section>

        {/* Mini topic homepage: tools */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">Revision tools</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/algorithms/visualiser" className="text-sky-300 font-semibold">Sorting visualiser</a> — step through bubble sort and practice tracing.
            </li>
            <li>
              <a href="/algorithms/tracing" className="text-sky-300 font-semibold">Trace table helper</a> — (placeholder) create and step through trace tables.
            </li>
            <li>
              <a href="/algorithms/notes" className="text-sky-300 font-semibold">Notes & worked examples</a> — concise explanations and exam tips.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
