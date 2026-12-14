import { useMemo, useState } from "react";
import { Check, ChevronRight, LockKeyhole, RotateCcw, X } from "lucide-react";
import { quizSchema } from "../data/quizData";

export default function QuizEngine({ onComplete }) {
  const [levelIndex, setLevelIndex] = useState(0);
  const [mode, setMode] = useState("Mixed");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const level = quizSchema.levels[levelIndex];
  const questions = useMemo(() => level.questions.filter((q) => mode === "Mixed" || q.type === mode.toLowerCase()), [level, mode]);
  const safeQuestions = questions.length ? questions : level.questions;
  const question = safeQuestions[questionIndex];

  const chooseLevel = (index) => {
    if (index > levelIndex + 0) {
      // Levels become available through quiz progression from the current active level.
    }
    setLevelIndex(index); setQuestionIndex(0); setSelected(null); setScore(0); setFinished(false);
  };
  const answer = (index) => { if (selected === null) setSelected(index); };
  const next = () => {
    const isCorrect = selected === question.answer;
    if (isCorrect) setScore((value) => value + 1);
    if (questionIndex + 1 >= safeQuestions.length) {
      const finalScore = score + (isCorrect ? 1 : 0);
      setFinished(true);
      if (levelIndex < quizSchema.levels.length - 1 && finalScore >= Math.ceil(safeQuestions.length * 0.6)) onComplete?.(levelIndex);
    } else setQuestionIndex((value) => value + 1);
    setSelected(null);
  };
  const reset = () => { setQuestionIndex(0); setSelected(null); setScore(0); setFinished(false); };

  return (
    <main>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-black uppercase tracking-[0.18em] text-violet-600">Grammar & vocabulary</p><h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">Quiz test</h1></div>
        <div className="flex gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
          {["Vocabulary", "Grammar", "Mixed"].map((item) => <button key={item} onClick={() => { setMode(item); reset(); }} className={`rounded-xl px-3 py-2 text-xs font-black ${mode === item ? "bg-violet-600 text-white" : "text-slate-500"}`}>{item}</button>)}
        </div>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {quizSchema.levels.map((item, index) => (
          <button key={item.id} onClick={() => chooseLevel(index)} className={`min-w-36 rounded-2xl border p-3 text-left ${levelIndex === index ? "border-violet-500 bg-violet-50 dark:bg-violet-500/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
            <span className="flex items-center justify-between text-sm font-black text-slate-900 dark:text-white">{item.id}{index > levelIndex ? <LockKeyhole size={14} className="text-slate-300" /> : <Check size={14} className="text-emerald-500" />}</span>
            <span className="mt-1 block text-[10px] font-bold text-slate-400">{item.name}</span>
          </button>
        ))}
      </div>

      {finished ? (
        <section className="mx-auto mt-6 max-w-2xl rounded-[28px] border border-slate-200 bg-white p-8 text-center card-shadow dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600"><Check size={30} /></div>
          <h2 className="mt-5 text-2xl font-black text-slate-900 dark:text-white">Level yakunlandi!</h2>
          <p className="mt-2 text-slate-500">Natija: <b>{score}/{safeQuestions.length}</b></p>
          <button onClick={reset} className="mx-auto mt-6 flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-black text-white"><RotateCcw size={16} /> Qayta boshlash</button>
        </section>
      ) : (
        <section className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-[28px] border border-slate-200 bg-white card-shadow dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800"><div className="flex items-center justify-between text-xs font-black text-slate-500"><span>{level.id} • Savol {questionIndex + 1}/{safeQuestions.length}</span><span>Ball: {score}</span></div><div className="mt-3 h-2 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-violet-600 transition-all" style={{ width: `${((questionIndex + 1) / safeQuestions.length) * 100}%` }} /></div></div>
          <div className="p-5 md:p-8">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black uppercase text-slate-500 dark:bg-slate-800">{question.type}</span>
            <h2 className="mt-5 text-xl font-black leading-8 text-slate-900 dark:text-white md:text-2xl">{question.question}</h2>
            <div className="mt-6 grid gap-3">
              {question.options.map((option, index) => {
                const isCorrect = selected !== null && index === question.answer;
                const isWrong = selected === index && index !== question.answer;
                return <button key={option} onClick={() => answer(index)} className={`flex items-center justify-between rounded-2xl border p-4 text-left text-sm font-bold transition ${isCorrect ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300" : isWrong ? "border-red-400 bg-red-50 text-red-700 dark:bg-red-500/10" : "border-slate-200 text-slate-700 hover:border-violet-300 dark:border-slate-700 dark:text-slate-200"}`}><span><b className="mr-3">{String.fromCharCode(65 + index)}.</b>{option}</span>{isCorrect ? <Check size={18} /> : isWrong ? <X size={18} /> : null}</button>;
              })}
            </div>
            {selected !== null && <div className={`mt-5 rounded-2xl p-4 text-sm leading-6 ${selected === question.answer ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300"}`}><b>{selected === question.answer ? "To‘g‘ri! " : "Yana urinib ko‘ring. "}</b>{question.explanation}</div>}
            <button disabled={selected === null} onClick={next} className="mt-6 ml-auto flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-40">{questionIndex + 1 === safeQuestions.length ? "Natijani ko‘rish" : "Keyingi savol"} <ChevronRight size={17} /></button>
          </div>
        </section>
      )}
    </main>
  );
}
