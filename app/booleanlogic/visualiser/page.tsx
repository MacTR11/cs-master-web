"use client";
import { useMemo, useState } from "react";

export default function Page() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const [c, setC] = useState(false);

  const outputs = useMemo(() => ({
    AND: a && b,
    OR: a || b,
    NOTC: !c,
    NAND: !(a && b),
    XOR: Boolean(a !== b),
  }), [a, b, c]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <header className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300">Logic, Gates & Circuits</p>
          <h1 className="mb-3 text-3xl md:text-4xl font-semibold tracking-tight">Logic visualiser</h1>
          <p className="max-w-2xl text-sm md:text-base text-slate-300">Toggle inputs and watch computed outputs for common gates.</p>
        </header>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <div className="mb-4 flex gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={a} onChange={(e) => setA(e.target.checked)} />
              <span className="text-sm">A</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={b} onChange={(e) => setB(e.target.checked)} />
              <span className="text-sm">B</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={c} onChange={(e) => setC(e.target.checked)} />
              <span className="text-sm">C</span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            {Object.entries(outputs).map(([k, v]) => (
              <div key={k} className="rounded p-3 bg-slate-900/50">
                <div className="text-xs text-slate-300">{k}</div>
                <div className="font-mono mt-1">{v ? '1' : '0'}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
