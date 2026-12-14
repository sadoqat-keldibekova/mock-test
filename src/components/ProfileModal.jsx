import { X, Trophy, Lock, CheckCircle2 } from "lucide-react";

export default function ProfileModal({ open, onClose, scores }) {
  if (!open) return null;
  const levels = ["A1", "A2", "B1", "B2", "C1"];
  const completed = Object.keys(scores || {}).length;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <aside className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl dark:bg-slate-900" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-600">Talaba profili</p>
            <h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">Azizbek</h2>
          </div>
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800"><X size={18} /></button>
        </div>

        <div className="mt-6 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-5 text-white">
          <div className="flex items-center justify-between">
            <div><p className="text-sm opacity-75">Joriy daraja</p><p className="mt-1 text-3xl font-black">B1</p></div>
            <Trophy size={36} className="text-amber-300" />
          </div>
          <div className="mt-5 h-2 rounded-full bg-white/20"><div className="h-full w-[58%] rounded-full bg-amber-300" /></div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-black text-slate-900 dark:text-white">CEFR yo‘li</h3>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {levels.map((level, i) => (
              <div key={level} className={`grid aspect-square place-items-center rounded-xl text-xs font-black ${i < 3 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" : i === 3 ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300" : "bg-slate-100 text-slate-400 dark:bg-slate-800"}`}>
                {i < 3 ? <CheckCircle2 size={16} /> : i === 3 ? level : <Lock size={13} />}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"><p className="text-2xl font-black text-slate-900 dark:text-white">{completed}</p><p className="text-xs font-bold text-slate-500">Yakunlangan mock</p></div>
          <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"><p className="text-2xl font-black text-slate-900 dark:text-white">5/7</p><p className="text-xs font-bold text-slate-500">Haftalik kunlar</p></div>
        </div>

        {Object.entries(scores || {}).length > 0 && (
          <div className="mt-5 space-y-2">
            {Object.entries(scores).map(([name, score]) => (
              <div key={name} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm dark:bg-slate-800"><span className="font-bold text-slate-600 dark:text-slate-300">{name}</span><b>{score}/75</b></div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
