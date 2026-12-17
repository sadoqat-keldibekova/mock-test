import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProfileModal from "./components/ProfileModal";
import AboutBooks from "./components/AboutBooks";
import VideoCourses from "./components/VideoCourses";
import QuizEngine from "./components/QuizEngine";
import MockGuide from "./components/MockGuide";
import ExamSimulator from "./components/ExamSimulator";

export default function App() {
  const [active, setActive] = useState("about");
  const [dark, setDark] = useState(() => localStorage.getItem("cefr-theme") === "dark");
  const [lang, setLang] = useState(() => localStorage.getItem("cefr-lang") || "uz");
  const [profileOpen, setProfileOpen] = useState(false);
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cefr-profile") || "null"); } catch { return null; }
  });
  const [scores, setScores] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cefr-scores") || "{}"); } catch { return {}; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("cefr-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => { localStorage.setItem("cefr-lang", lang); }, [lang]);
  useEffect(() => { localStorage.setItem("cefr-scores", JSON.stringify(scores)); }, [scores]);
  useEffect(() => {
    if (profile) localStorage.setItem("cefr-profile", JSON.stringify(profile));
    else localStorage.removeItem("cefr-profile");
  }, [profile]);

  const addResult = (level, average) => setScores((prev) => ({ ...prev, [`${level} Mock`]: average }));

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-700 transition-colors dark:bg-slate-950 dark:text-slate-200">
      <Navbar active={active} setActive={setActive} dark={dark} setDark={setDark} lang={lang} setLang={setLang} openProfile={() => setProfileOpen(true)} />
      <div className="mx-auto max-w-[1500px] px-4 py-5 md:px-7 md:py-7">
        {active === "about" && <AboutBooks setActive={setActive} />}
        {active === "videos" && <VideoCourses setActive={setActive} />}
        {active === "quiz" && <QuizEngine />}
        {active === "mock" && <MockGuide lang={lang} />}
        {active === "exam" && <ExamSimulator onResult={addResult} />}
      </div>
      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} scores={scores} profile={profile} onSave={setProfile} lang={lang} />
    </div>
  );
}
