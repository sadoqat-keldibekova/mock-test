import { BookOpen, Moon, Sun, User, Menu, X } from "lucide-react";
import { useState } from "react";

export const navItems = [
  { id: "about", uz: "Biz haqimizda", en: "About Us" },
  { id: "videos", uz: "Video darslar", en: "Video Lessons" },
  { id: "quiz", uz: "Quiz test", en: "Quiz Test" },
  { id: "mock", uz: "Mock", en: "Mock Guide" },
  { id: "exam", uz: "Imtihon", en: "Exam" }
];

export default function Navbar({ active, setActive, dark, setDark, lang, setLang, openProfile }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const go = (id) => { setActive(id); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 glass dark:border-slate-800">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-3 md:px-7">
        <button onClick={() => go("about")} className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-500/20">
            <BookOpen size={21} />
          </span>
          <span className="text-left">
            <span className="block text-sm font-black tracking-tight text-slate-900 dark:text-white">CEFR</span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-400">Akademiya</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 rounded-2xl bg-slate-100/80 p-1.5 lg:flex dark:bg-slate-900">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => go(item.id)}
              className={`rounded-xl px-3.5 py-2 text-sm font-bold transition ${active === item.id ? "bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300" : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}>
              {lang === "uz" ? item.uz : item.en}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} aria-label="Theme" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setLang(lang === "uz" ? "en" : "uz")} className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-black text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            {lang.toUpperCase()}
          </button>
          <button onClick={openProfile} className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-white dark:bg-violet-600">
            <User size={18} />
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 lg:hidden dark:border-slate-700">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="grid gap-1 border-t border-slate-200 p-3 lg:hidden dark:border-slate-800">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => go(item.id)} className={`rounded-xl px-4 py-3 text-left text-sm font-bold ${active === item.id ? "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300" : "text-slate-600 dark:text-slate-300"}`}>
              {lang === "uz" ? item.uz : item.en}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
