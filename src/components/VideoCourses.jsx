import { useState } from "react";
import { CheckCircle2, Clock3, LockKeyhole, Play } from "lucide-react";
import { videoLessonsData } from "../data/videoLessonsData";
import { getYouTubeEmbed, getYouTubeWatchUrl } from "../api/mediaApi";

export default function VideoCourses({ setActive }) {
  const levels = ["A1", "A2", "B1", "B2", "C1"];
  const [level, setLevel] = useState("A1");
  const lesson = videoLessonsData.find((item) => item.level === level) || videoLessonsData[0];
  return (
    <main>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-black uppercase tracking-[0.18em] text-violet-600">Video academy</p><h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">Darslar bo‘limi</h1></div>
        <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
          {levels.map((item) => <button key={item} onClick={() => setLevel(item)} className={`rounded-xl px-3 py-2 text-xs font-black transition ${level === item ? "bg-violet-600 text-white" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>{item}</button>)}
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="card-shadow rounded-2xl border border-slate-200/70 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          {videoLessonsData.map((item) => (
            <button key={item.id} onClick={() => setLevel(item.level)} className={`mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${level === item.level ? "bg-violet-50 dark:bg-violet-500/10" : "hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
              <span className={`grid h-9 w-9 place-items-center rounded-lg text-xs font-black ${level === item.level ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 dark:bg-slate-800"}`}>{item.level}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-xs font-black text-slate-800 dark:text-slate-200">{item.title}</span><span className="mt-1 flex items-center gap-1 text-[10px] text-slate-400"><Clock3 size={11} /> {item.duration}</span></span>
              {item.level === "C1" ? <LockKeyhole size={14} className="text-slate-300" /> : <CheckCircle2 size={14} className="text-emerald-500" />}
            </button>
          ))}
        </aside>

        <section className="card-shadow overflow-hidden rounded-2xl border border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="aspect-video w-full bg-slate-950">
            <iframe
              className="h-full w-full"
              src={getYouTubeEmbed(lesson.videoId)}
              title={lesson.title}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <a
            href={getYouTubeWatchUrl(lesson.videoId)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 pb-3 text-xs font-black text-violet-600 dark:text-violet-300"
          >
            YouTube’da ochish
          </a>
          <div className="grid gap-6 p-5 md:grid-cols-[1fr_280px] md:p-7">
            <div><span className="text-xs font-black text-violet-600">{lesson.level} • {lesson.duration}</span><h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">{lesson.title}</h2><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{lesson.description}</p></div>
            <aside className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70"><p className="text-xs font-black uppercase tracking-wider text-slate-400">Asosiy notes</p><ul className="mt-3 space-y-2">{lesson.notes.map((note) => <li key={note} className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200"><CheckCircle2 size={14} className="text-emerald-500" /> {note}</li>)}</ul></aside>
          </div>
          <div className="border-t border-slate-100 px-5 py-4 dark:border-slate-800 md:px-7"><button onClick={() => setActive("quiz")} className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-black text-white"><Play size={16} /> Dars yuzasidan mini-quiz</button></div>
        </section>
      </div>
    </main>
  );
}
