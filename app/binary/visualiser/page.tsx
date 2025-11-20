"use client";
import { useMemo, useState } from "react";

export default function Page() {
  const [a, setA] = useState(13);
  const [b, setB] = useState(7);

  const bitsA = useMemo(() => (a >= 0 ? a.toString(2).padStart(8, "0") : (256 + a).toString(2)), [a]);
  const bitsB = useMemo(() => (b >= 0 ? b.toString(2).padStart(8, "0") : (256 + b).toString(2)), [b]);

  const sum = (a + b) & 0xff;
  const sumBits = sum.toString(2).padStart(8, "0");

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <header className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300">Number systems</p>
          <h1 className="mb-3 text-3xl md:text-4xl font-semibold tracking-tight">Binary visualiser</h1>
          <p className="max-w-2xl text-sm md:text-base text-slate-300">Toggle values and see 8-bit binary, addition, and bitwise results.</p>
        </header>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs text-slate-300">Value A (denary)</label>
              <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} className="mt-1 w-full rounded px-2 py-1 text-black" />
            </div>
            <div>
              <label className="text-xs text-slate-300">Value B (denary)</label>
              <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} className="mt-1 w-full rounded px-2 py-1 text-black" />
            </div>
            <div>
              <label className="text-xs text-slate-300">Sum (8-bit)</label>
              <div className="mt-1 rounded px-2 py-1 bg-slate-800 text-slate-100 font-mono">{sum} ({sumBits})</div>
            </div>
          </div>

          <div className="mb-3">
            <div className="text-xs text-slate-300">A (binary)</div>
            <div className="font-mono text-sm bg-slate-900/60 p-2 rounded mt-1">{bitsA}</div>
          </div>
          <div className="mb-3">
            <div className="text-xs text-slate-300">B (binary)</div>
            <div className="font-mono text-sm bg-slate-900/60 p-2 rounded mt-1">{bitsB}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded p-3 bg-slate-900/50">
              <div className="text-xs text-slate-300">Bitwise AND</div>
              <div className="font-mono mt-1">{(a & b).toString(2).padStart(8, "0")} ({a & b})</div>
            </div>
            <div className="rounded p-3 bg-slate-900/50">
              <div className="text-xs text-slate-300">Bitwise OR</div>
              <div className="font-mono mt-1">{(a | b).toString(2).padStart(8, "0")} ({a | b})</div>
            </div>
            <div className="rounded p-3 bg-slate-900/50">
              <div className="text-xs text-slate-300">Bitwise XOR</div>
              <div className="font-mono mt-1">{(a ^ b).toString(2).padStart(8, "0")} ({a ^ b})</div>
            </div>
            <div className="rounded p-3 bg-slate-900/50">
              <div className="text-xs text-slate-300">A + B (raw)</div>
              <div className="font-mono mt-1">{(a + b).toString(2).padStart(8, "0")} ({a + b})</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
