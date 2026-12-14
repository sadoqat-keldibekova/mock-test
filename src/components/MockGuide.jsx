import { useState } from "react";
import { ChevronRight, Clock3, Headphones, BookOpenText, PencilLine, Mic2 } from "lucide-react";
import ScoreCalculator from "./ScoreCalculator";

const sections = [
  { id: 1, title: "LISTENING", short: "Listening", time: "45 Min", questions: "35", icon: Headphones, color: "violet", parts: [
    ["Part 1", "8 q", "Short conversations • 3 options"],
    ["Part 2", "6 q", "Monologue gap-filling"],
    ["Part 3", "4 q", "4 speakers matched to opinions"],
    ["Part 4", "5 q", "Match heard information"],
    ["Part 5", "6 q", "Longer conversations • MCQ"],
    ["Part 6", "6 q", "Lecture note completion"]
  ], tip: "Eng qiyin qismlar: Part 3, 4 va 6. Paraphrase va distractor so‘zlarga e’tibor bering." },
  { id: 2, title: "READING", short: "Reading", time: "60 Min", questions: "35", icon: BookOpenText, color: "cyan", parts: [
    ["Part 1", "6 q", "One-word gap filling"],
    ["Part 2", "8 q", "Match needs to 10 short texts"],
    ["Part 3", "6 q", "Headings for paragraphs"],
    ["Part 4", "9 q", "Long text MCQ & T / F / NG"],
    ["Part 5", "6 q", "Summary completion & questions"]
  ], tip: "Avval heading va so‘roqni o‘qing, keyin passage ichidan mos ma’noni izlang." },
  { id: 3, title: "WRITING", short: "Writing", time: "60 Min", questions: "3 tasks", icon: PencilLine, color: "amber", parts: [
    ["Task 1.1", "50 words", "Informal email to a friend"],
    ["Task 1.2", "120–150", "Formal email / complaint / inquiry"],
    ["Task 2", "180–200", "Essay: opinion, pros-cons, discussion or solution"]
  ], tip: "Grading: Task Achievement • Coherence/Cohesion • Lexical Resource • Grammar Range/Accuracy." },
  { id: 4, title: "SPEAKING", short: "Speaking", time: "15 Min", questions: "4 parts", icon: Mic2, color: "emerald", parts: [
    ["Part 1.1", "~2 min", "Personal questions"],
    ["Part 1.2", "~3 min", "Picture description & comparison"],
    ["Part 2", "~5 min", "Situation, analysis & solution"],
    ["Part 3", "~5 min", "Abstract discussion with position"]
  ], tip: "Qisqa javobga ortiq e’tibor bermang; sabab, misol va muqobil nuqtai nazar kiriting." }
];

export default function MockGuide() {
  const [active, setActive] = useState(0);
  const section = sections[active];
  const Icon = section.icon;
  return (
    <main>
      <div><p className="text-xs font-black uppercase tracking-[0.18em] text-violet-600">Updated post-Oct 2025</p><h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">CEFR Multilevel Mock Guide</h1></div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((item, index) => { const ItemIcon = item.icon; return (
          <button key={item.id} onClick={() => setActive(index)} className={`rounded-2xl border p-4 text-left transition ${active === index ? "border-violet-500 bg-violet-50 dark:bg-violet-500/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
            <div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-violet-600 shadow-sm dark:bg-slate-800"><ItemIcon size={19} /></span><span className="text-xs font-black text-slate-400">0{item.id}</span></div>
            <p className="mt-4 text-lg font-black text-slate-900 dark:text-white">{item.title}</p><p className="mt-1 text-xs font-bold text-slate-400">{item.questions} • {item.time}</p>
          </button>
        ); })}
      </div>

      <section className="mt-5 overflow-hidden rounded-[28px] border border-slate-200 bg-white card-shadow dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 dark:border-slate-800"><div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-600 text-white"><Icon size={22} /></span><div><p className="text-xs font-black uppercase text-slate-400">{section.short}</p><h2 className="text-xl font-black text-slate-900 dark:text-white">{section.title}</h2></div></div><span className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300"><Clock3 size={14} /> {section.time}</span></div>
        <div className="grid gap-3 p-5 md:grid-cols-2 lg:grid-cols-3">{section.parts.map(([name, count, text]) => <article key={name} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"><div className="flex items-center justify-between"><b className="text-sm text-slate-900 dark:text-white">{name}</b><span className="rounded-full bg-violet-100 px-2 py-1 text-[10px] font-black text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">{count}</span></div><p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">{text}</p></article>)}</div>
        <div className="mx-5 mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold leading-6 text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">Pro tip: {section.tip}</div>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]"><ScoreCalculator /><section className="rounded-2xl border border-slate-200 bg-white p-5 card-shadow dark:border-slate-800 dark:bg-slate-900"><p className="text-xs font-black uppercase tracking-wider text-slate-400">7-day plan</p><h3 className="mt-1 font-black text-slate-900 dark:text-white">B2/C1 haftalik jadval</h3><div className="mt-4 space-y-2">{[["Dushanba","Listening 45m"],["Seshanba","Reading 60m"],["Chorshanba","Writing Task 1"],["Payshanba","Writing Essay"],["Juma","Speaking 15m"],["Shanba","Full mock"],["Yakshanba","Xato tahlili"]].map(([day, task]) => <div key={day} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-800"><b className="text-slate-700 dark:text-slate-200">{day}</b><span className="text-slate-400">{task}</span></div>)}</div></section></div>
    </main>
  );
}
