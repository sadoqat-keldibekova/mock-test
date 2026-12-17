import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

export default function ScoreCalculator({ lang = "uz" }) {
  const [scores, setScores] = useState({ listening: 52, reading: 55, writing: 48, speaking: 50 });
  const average = useMemo(() => Math.round((Number(scores.listening) + Number(scores.reading) + Number(scores.writing) + Number(scores.speaking)) / 4), [scores]);
  const level = average < 38 ? "Below B1" : average <= 50 ? "B1" : average <= 64 ? "B2" : "C1";
  const isUzbek = lang === "uz";
  const set = (key, value) => setScores((prev) => ({ ...prev, [key]: Math.max(0, Math.min(75, Number(value) || 0)) }));
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 card-shadow dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"><Calculator size={19} /></span><div><p className="text-xs font-black uppercase tracking-wider text-slate-400">0–75 {isUzbek ? "kalkulyator" : "calculator"}</p><h3 className="font-black text-slate-900 dark:text-white">{isUzbek ? "CEFR natija kalkulyatori" : "CEFR score calculator"}</h3></div></div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {Object.entries(scores).map(([key, value]) => (
          <label key={key} className="text-[10px] font-black uppercase text-slate-400">{key}<input type="number" min="0" max="75" value={value} onChange={(e) => set(key, e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-base font-black text-slate-900 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
        ))}
      </div>
      <div className="mt-5 flex items-end justify-between rounded-2xl bg-slate-950 p-5 text-white"><div><p className="text-xs text-slate-400">{isUzbek ? "O‘rtacha natija" : "Average score"}</p><p className="mt-1 text-4xl font-black">{average}</p></div><div className="rounded-xl bg-violet-500 px-4 py-2 text-lg font-black">{level}</div></div>
    </section>
  );
}
