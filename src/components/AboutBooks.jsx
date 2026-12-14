import { ArrowRight, BookOpen, GraduationCap, PlayCircle, ShieldCheck, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { booksData } from "../data/booksData";
import { findOpenLibraryCover, getBookCoverFallback, getOpenLibraryCover } from "../api/mediaApi";

export default function AboutBooks({ setActive }) {
  const [selected, setSelected] = useState(null);
  const [coverMap, setCoverMap] = useState({});
  useEffect(() => {
    let active = true;
    Promise.all(booksData.map(async (book) => [book.id, await findOpenLibraryCover(book.title)]))
      .then((entries) => {
        if (active) setCoverMap(Object.fromEntries(entries));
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
                <button onClick={() => setSelected(book)} className="mt-4 flex items-center gap-2 text-xs font-black text-violet-600 dark:text-violet-300">Ko‘rib chiqish <ArrowRight size={14} /></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg rounded-[28px] bg-white p-6 dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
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
            <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">{selected.description}</p>
            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-black text-white dark:bg-violet-600"><Download size={17} /> Preview / Download info</button>
          </div>
        </div>
      )}
    </main>
  );
}
