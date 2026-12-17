import { ArrowRight, BookOpen, GraduationCap, PlayCircle, ShieldCheck, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { booksData } from "../data/booksData";
import booksRecommendations from "../data/booksRecommendations.json";
import { findArchivePdfUrl, findOpenLibraryCover, getBookCoverFallback, getOpenLibraryCover } from "../api/mediaApi";

export default function AboutBooks({ setActive }) {
  const [selected, setSelected] = useState(null);
  const [coverMap, setCoverMap] = useState({});
  const [pdfMap, setPdfMap] = useState({});
  const recommendation = selected
    ? booksRecommendations.find((book) => book.id === selected.id)
    : null;
  useEffect(() => {
    let active = true;
    Promise.all(booksData.map(async (book) => [book.id, await findOpenLibraryCover(book.title)]))
      .then((entries) => {
        if (active) setCoverMap(Object.fromEntries(entries));
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all(booksData.map(async (book) => [book.id, await findArchivePdfUrl(book.title, book.isbn)]))
      .then((entries) => {
        if (active) setPdfMap(Object.fromEntries(entries));
      });
    return () => { active = false; };
  }, []);
  return (
    <main>
      <section className="relative overflow-hidden rounded-[32px] bg-slate-950 px-6 py-12 text-white md:px-12 md:py-16">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-violet-200">A1–C1 tayyorlov platformasi</span>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.05] md:text-6xl">Ingliz tilini noldan mukammal darajagacha o‘rganing.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">Video darslar, bosqichli testlar va to‘liq CEFR Mock imtihonlar bilan o‘rganishni real natijaga aylantiring.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => setActive("exam")} className="flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-black hover:bg-violet-400">Imtihon boshlash <ArrowRight size={17} /></button>
              <button onClick={() => setActive("videos")} className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-black hover:bg-white/15"><PlayCircle size={17} /> Darslarni ko‘rish</button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[["6", "CEFR darajasi yo‘li"], ["35+", "Reading & Listening"], ["4", "til ko‘nikmasi"], ["75", "maksimal ball"]].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                <p className="text-3xl font-black text-white">{value}</p><p className="mt-1 text-xs font-bold text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          [GraduationCap, "Strukturali o‘qish", "A1 dan C1 gacha har bir bosqich aniq maqsad va progress bilan."],
          [BookOpen, "Amaliy o‘quv materiallari", "Grammar, vocabulary, reading, listening va writing mashqlari."],
          [ShieldCheck, "Real mock imtihon", "Updated format, live timer, score report va CEFR badge."]
        ].map(([Icon, title, text]) => (
          <article key={title} className="card-shadow rounded-2xl border border-slate-200/70 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300"><Icon size={21} /></span>
            <h3 className="mt-4 font-black text-slate-900 dark:text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>
          </article>
        ))}
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between">
          <div><p className="text-xs font-black uppercase tracking-[0.18em] text-violet-600">Kutubxona</p><h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">Tavsiya qilinadigan kitoblar</h2></div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {booksData.map((book) => (
            <article key={book.id} className="card-shadow group overflow-hidden rounded-2xl border border-slate-200/70 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-850">
                <img
                  src={coverMap[book.id] || getOpenLibraryCover(book.isbn)}
                  alt={book.title}
                  loading="lazy"
                  className="h-40 w-28 rounded-md object-cover shadow-xl transition duration-300 group-hover:-translate-y-1"
                  onLoad={(e) => {
                    if (e.currentTarget.naturalWidth <= 1) {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = getBookCoverFallback(book.title, book.author);
                    }
                  }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getBookCoverFallback(book.title, book.author);
                  }}
                />
              </div>
              <div className="p-5">
                <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-black text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">{book.level}</span>
                <h3 className="mt-3 font-black text-slate-900 dark:text-white">{book.title}</h3>
                <p className="mt-1 text-xs font-bold text-slate-400">{book.author}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button onClick={() => setSelected(book)} className="flex items-center gap-2 text-xs font-black text-violet-600 dark:text-violet-300">Ko‘rib chiqish <ArrowRight size={14} /></button>
                  <a href={pdfMap[book.id] || book.pdfUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-lg border border-violet-200 px-2.5 py-1.5 text-[10px] font-black text-violet-700 hover:bg-violet-50 dark:border-violet-500/30 dark:text-violet-300 dark:hover:bg-violet-500/10"><FileText size={13} /> PDF / Preview</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-6 dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
            <div className="flex gap-5"><img
              src={coverMap[selected.id] || getOpenLibraryCover(selected.isbn)}
              alt={selected.title}
              className="h-36 w-24 rounded-lg object-cover"
              onLoad={(e) => {
                if (e.currentTarget.naturalWidth <= 1) {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = getBookCoverFallback(selected.title, selected.author);
                }
              }}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = getBookCoverFallback(selected.title, selected.author);
              }}
            /><div><span className="text-xs font-black text-violet-600">{selected.level}</span><h3 className="mt-1 text-xl font-black dark:text-white">{selected.title}</h3><p className="mt-1 text-sm text-slate-500">{selected.author}</p></div></div>
            {recommendation && (
              <div className="mt-5 space-y-5">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-[10px] font-black text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">{recommendation.category}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300">{recommendation.level}</span>
                </div>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{recommendation.description}</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-500/10">
                    <p className="text-xs font-black uppercase text-emerald-700 dark:text-emerald-300">Kimlarga tavsiya etiladi</p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{recommendation.recommendedFor.map((item) => <li key={item}>• {item}</li>)}</ul>
                  </div>
                  <div className="rounded-2xl bg-amber-50 p-4 dark:bg-amber-500/10">
                    <p className="text-xs font-black uppercase text-amber-700 dark:text-amber-300">Kimlarga tavsiya etilmaydi</p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{recommendation.notRecommendedFor.map((item) => <li key={item}>• {item}</li>)}</ul>
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
                  <p className="text-xs font-black uppercase text-slate-400">Oldingi bilim</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{recommendation.prerequisites}</p>
                </div>
                <div>
                  <p className="text-xs font-black uppercase text-violet-600">Bu kitobdan o'rganiladigan natijalar</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">{recommendation.learningOutcomes.map((item) => <div key={item} className="rounded-xl bg-violet-50 px-3 py-2.5 text-sm text-slate-700 dark:bg-violet-500/10 dark:text-slate-300">✓ {item}</div>)}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
