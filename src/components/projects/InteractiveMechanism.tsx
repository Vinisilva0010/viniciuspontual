"use client";
import { useEffect, useState } from "react";
export type MechStep = { state: string; title: string; body: string; evidence: string; active: number };
export type MechBox = { label: string; sub: string };
export default function InteractiveMechanism({ boxes, steps, accent, paper, labels }: { boxes: MechBox[]; steps: MechStep[]; accent: string; paper: string; labels: { step: string; of: string; prev: string; next: string; play: string; pause: string; evidence: string } }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((v) => (v + 1) % steps.length), 3400);
    return () => clearInterval(id);
  }, [playing, steps.length]);
  const s = steps[i];
  return (
    <section aria-label={s.title} className="border-4 border-black shadow-[8px_8px_0_#000] max-w-full overflow-hidden" style={{ background: paper }}>
      <div className="grid grid-cols-2 md:grid-cols-5 border-b-4 border-black">
        {boxes.map((b, idx) => (
          <button key={b.label} onClick={() => { const t = steps.findIndex((x) => x.active === idx); if (t >= 0) setI(t); setPlaying(false); }}
            className="min-w-0 text-left p-3 sm:p-4 border-black border-r-2 border-b-2 md:border-b-0 min-h-24 transition-all"
            style={{ background: idx === s.active ? accent : "#fff", transform: idx === s.active ? "translateY(-4px)" : "none" }}>
            <span className="block font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider break-words" style={{ color: idx === s.active ? "#fff" : "#000" }}>{String(idx + 1).padStart(2, "0")} / {b.label}</span>
            <span className="block text-xs sm:text-sm font-bold mt-2 leading-snug" style={{ color: idx === s.active ? "#fff" : "#000" }}>{b.sub}</span>
          </button>
        ))}
      </div>
      <div className="p-5 sm:p-8 grid lg:grid-cols-[1.15fr_.85fr] gap-6 items-stretch">
        <div>
          <p className="font-mono text-xs font-black uppercase tracking-[.25em]">{labels.step} {i + 1} {labels.of} {steps.length}</p>
          <div className="flex gap-2 my-4">
            {steps.map((_, idx) => (
              <button key={idx} aria-label={`${labels.step} ${idx + 1}`} onClick={() => { setI(idx); setPlaying(false); }} className="h-3 flex-1 border-2 border-black" style={{ background: idx <= i ? accent : "#fff" }} />
            ))}
          </div>
          <h2 className="text-4xl sm:text-6xl font-black uppercase leading-none tracking-tight break-words" style={{ color: accent }}>{s.state}</h2>
          <h3 className="text-2xl sm:text-3xl font-black mt-4">{s.title}</h3>
          <p className="text-base sm:text-lg font-semibold leading-relaxed mt-3 max-w-2xl">{s.body}</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <button onClick={() => { setI((i - 1 + steps.length) % steps.length); setPlaying(false); }} className="border-2 border-black bg-white px-4 py-2 font-black uppercase text-sm shadow-[4px_4px_0_#000] active:translate-y-1 active:shadow-none">← {labels.prev}</button>
            <button onClick={() => setPlaying(!playing)} className="border-2 border-black px-4 py-2 font-black uppercase text-sm shadow-[4px_4px_0_#000] active:translate-y-1 active:shadow-none" style={{ background: accent, color: "#fff" }}>{playing ? labels.pause : labels.play}</button>
            <button onClick={() => { setI((i + 1) % steps.length); setPlaying(false); }} className="border-2 border-black bg-black px-4 py-2 font-black uppercase text-sm active:translate-y-1" style={{ color: "#fff" }}>{labels.next} →</button>
          </div>
        </div>
        <div className="border-4 border-black bg-white p-5 sm:p-6 flex flex-col min-w-0">
          <p className="font-mono text-xs font-black uppercase tracking-[.25em] border-b-2 border-black pb-3">{labels.evidence}</p>
          <pre className="whitespace-pre-wrap break-words font-mono text-sm sm:text-base font-bold leading-relaxed mt-5 flex-1">{s.evidence}</pre>
          <div className="mt-6 h-4 border-2 border-black bg-white overflow-hidden"><div className="h-full transition-all duration-700" style={{ width: `${((i + 1) / steps.length) * 100}%`, background: accent }} /></div>
        </div>
      </div>
    </section>
  );
}
