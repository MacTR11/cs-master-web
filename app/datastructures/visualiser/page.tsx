"use client";
import { useState } from "react";

export default function Page() {
  const [stack, setStack] = useState<number[]>([]);
  const [queue, setQueue] = useState<number[]>([]);
  const [value, setValue] = useState(0);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <header className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300">Data Structures</p>
          <h1 className="mb-3 text-3xl md:text-4xl font-semibold tracking-tight">Stack & Queue visualiser</h1>
          <p className="max-w-2xl text-sm md:text-base text-slate-300">Interactively push/pop and enqueue/dequeue values to see how stacks and queues behave.</p>
        </header>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs text-slate-300">Value</label>
              <input type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} className="mt-1 w-full rounded px-2 py-1 text-black" />
            </div>
            <div className="flex items-end gap-2">
              <button onClick={() => setStack((s) => [value, ...s])} className="rounded-full bg-sky-400 px-4 py-1 text-sm font-semibold text-slate-900">Push</button>
              <button onClick={() => setStack((s) => s.slice(1))} className="rounded-full border px-4 py-1 text-sm">Pop</button>
            </div>
            <div className="flex items-end gap-2">
              <button onClick={() => setQueue((q) => [...q, value])} className="rounded-full bg-sky-400 px-4 py-1 text-sm font-semibold text-slate-900">Enqueue</button>
              <button onClick={() => setQueue((q) => q.slice(1))} className="rounded-full border px-4 py-1 text-sm">Dequeue</button>
            </div>
          </div>

          <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded p-3 bg-slate-900/50">
              <div className="text-xs text-slate-300 mb-2">Stack (top shown first)</div>
              <div className="space-y-2">
                {stack.map((v, i) => (
                  <div key={i} className="rounded bg-slate-800/70 px-3 py-1 text-sm">{v}</div>
                ))}
                {stack.length === 0 && <div className="text-xs text-slate-400">(empty)</div>}
              </div>
            </div>

            <div className="rounded p-3 bg-slate-900/50">
              <div className="text-xs text-slate-300 mb-2">Queue (front shown first)</div>
              <div className="space-y-2">
                {queue.map((v, i) => (
                  <div key={i} className="rounded bg-slate-800/70 px-3 py-1 text-sm">{v}</div>
                ))}
                {queue.length === 0 && <div className="text-xs text-slate-400">(empty)</div>}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
