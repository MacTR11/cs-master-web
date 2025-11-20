export default function DataStructuresPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        {/* Breadcrumb */}
        <div className="mb-6 text-xs text-slate-400">
          <span className="text-slate-500">Home</span> <span className="mx-1">/</span>{" "}
          <span className="text-slate-300">A-level</span> <span className="mx-1">/</span>{" "}
          <span className="text-sky-300">Data structures</span>
        </div>

        {/* Header */}
        <header className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300">
            A-Level Computer Science
          </p>
          <h1 className="mb-3 text-3xl md:text-4xl font-semibold tracking-tight">
            Data Structures
          </h1>
          <p className="max-w-2xl text-sm md:text-base text-slate-300">
            Understand how data can be organised in memory using arrays, stacks,
            queues, linked lists, trees, and graphs – and why each structure is
            suited to different kinds of problems.
          </p>
        </header>

        {/* Grid of structures */}
        <section className="mb-10">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">
            Core structures
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Arrays & lists",
                desc: "Fixed-size vs dynamic, indexing, iteration, and common operations.",
              },
              {
                title: "Stacks",
                desc: "LIFO, call stacks, undo features, push/pop/peek operations.",
              },
              {
                title: "Queues",
                desc: "FIFO, printer queues, buffers, circular queues.",
              },
              {
                title: "Linked lists",
                desc: "Nodes, pointers, insertion and deletion in O(1) time (with reference).",
              },
              {
                title: "Trees",
                desc: "Binary trees, binary search trees, traversals (in-order, pre-order, post-order).",
              },
              {
                title: "Graphs",
                desc: "Nodes and edges, adjacency lists, real-world networks.",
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

        {/* Concept highlight */}
        <section className="mb-10 rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">
            Exam tip: choose the right structure
          </h2>
          <p className="mb-3 text-sm text-slate-300">
            A classic exam theme is: &quot;Which data structure is most appropriate
            for this scenario?&quot; To score highly, you must link your choice to
            specific operations.
          </p>
          <ul className="mb-3 list-disc space-y-1 pl-5 text-sm text-slate-300">
            <li>Use a <span className="font-semibold">queue</span> for fair, first-come-first-served processing.</li>
            <li>Use a <span className="font-semibold">stack</span> for backtracking or undo features.</li>
            <li>Use a <span className="font-semibold">BST</span> for efficient searching in ordered data.</li>
          </ul>
          <p className="text-xs text-slate-400">
            Always explain: what operations are needed, how often, and how the
            structure supports them efficiently.
          </p>
        </section>

        {/* Mini topic homepage: tools */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="mb-3 text-sm font-semibold text-slate-200">Revision tools</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/datastructures/visualiser" className="text-sky-300 font-semibold">Stack & Queue visualiser</a> — interactively push/pop and enqueue/dequeue.
            </li>
            <li>
              <a href="/datastructures/notes" className="text-sky-300 font-semibold">Notes & worked examples</a> — linked lists and trees explained.
            </li>
            <li>
              <a href="/datastructures/exercises" className="text-sky-300 font-semibold">Practice exercises</a> — short questions to test understanding.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
