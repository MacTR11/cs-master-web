"use client";
import { useCallback, useEffect, useRef, useState } from "react";

function SortingVisualizer() {
  const [arr, setArr] = useState(() => Array.from({ length: 12 }, () => Math.floor(Math.random() * 80) + 10));
  const [iIndex, setIIndex] = useState(0);
  const [jIndex, setJIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  const step = useCallback(() => {
    setArr((a) => {
      const arrCopy = a.slice();
      const i = iIndex;
      const j = jIndex;
      if (i >= arrCopy.length) {
        setRunning(false);
        return arrCopy;
      }
      if (j >= arrCopy.length - i - 1) {
        setIIndex(i + 1);
        setJIndex(0);
      } else {
        if (arrCopy[j] > arrCopy[j + 1]) {
          const tmp = arrCopy[j];
          arrCopy[j] = arrCopy[j + 1];
          arrCopy[j + 1] = tmp;
        }
        setJIndex(j + 1);
      }
      return arrCopy;
    });
  }, [iIndex, jIndex]);

  useEffect(() => {
    if (running) {
      timerRef.current = window.setInterval(() => step(), 300);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running, step]);

  function randomize() {
    setArr(Array.from({ length: 12 }, () => Math.floor(Math.random() * 80) + 10));
    setIIndex(0);
    setJIndex(0);
    setRunning(false);
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <button onClick={randomize} className="rounded-full bg-sky-400 px-4 py-1 text-sm font-semibold text-slate-900">Randomize</button>
        <button onClick={() => { step(); }} className="rounded-full border px-4 py-1 text-sm">Step</button>
        <button onClick={() => setRunning((r) => !r)} className="rounded-full border px-4 py-1 text-sm">{running ? 'Pause' : 'Play'}</button>
      </div>

      <div className="flex items-end gap-2 h-36">
        {arr.map((v, idx) => (
          <div key={idx} className={`flex-1 relative`}>
            <div style={{ height: `${v}%` }} className={`w-full rounded-sm bg-gradient-to-t from-sky-400 to-sky-200 ${idx === jIndex || idx === jIndex+1 ? 'ring-2 ring-sky-300' : ''}`}></div>
            <div className="absolute left-0 right-0 bottom-0 text-[10px] text-center text-slate-900">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <header className="mb-10">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300">A-Level Computer Science</p>
          <h1 className="mb-3 text-3xl md:text-4xl font-semibold tracking-tight">Sorting visualiser</h1>
          <p className="max-w-2xl text-sm md:text-base text-slate-300">Step through bubble sort with play/pause and step controls.</p>
        </header>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5">
          <SortingVisualizer />
        </section>
      </div>
    </main>
  );
}
