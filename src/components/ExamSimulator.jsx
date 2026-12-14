import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Pause, Play, Square, Volume2, ChevronLeft, ChevronRight, Clock3, Award, Download, RotateCcw } from "lucide-react";
import { mockExamData } from "../data/mockExamData";

const sectionInfo = [
  { id: "listening", label: "Listening", time: 45 },
  { id: "reading", label: "Reading", time: 60 },
  { id: "writing", label: "Writing", time: 60 },
  { id: "speaking", label: "Speaking", time: 15 }
];

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

export default function ExamSimulator({ onResult }) {
  const [mode, setMode] = useState("full");
  const [sectionIndex, setSectionIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [seconds, setSeconds] = useState(45 * 60);
  const [answers, setAnswers] = useState({});
  const [writingIndex, setWritingIndex] = useState(0);
  const [writingText, setWritingText] = useState("");
  const [speakingIndex, setSpeakingIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [rubrics, setRubrics] = useState({ writing: 50, speaking: 50 });
  const [finished, setFinished] = useState(false);
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);
  const reportedResult = useRef(false);
  const section = sectionInfo[sectionIndex];

  useEffect(() => {
    if (!started || seconds <= 0 || finished) return;
    const timer = setInterval(() => setSeconds((value) => value <= 1 ? 0 : value - 1), 1000);
    return () => clearInterval(timer);
  }, [started, seconds, finished]);

  useEffect(() => {
    if (seconds === 0 && started) nextSection();
  }, [seconds]);

  useEffect(() => {
    if (finished && !reportedResult.current) {
      reportedResult.current = true;
      onResult?.(ceftLevel, average);
    }
  }, [finished]);

  const startExam = (practiceId) => {
    if (practiceId) setSectionIndex(sectionInfo.findIndex((item) => item.id === practiceId));
    setStarted(true); setFinished(false);
    setSeconds((practiceId ? sectionInfo.find((item) => item.id === practiceId).time : sectionInfo[sectionIndex].time) * 60);
  };
  const nextSection = () => {
    if (mode === "practice" || sectionIndex === sectionInfo.length - 1) {
      setFinished(true); setStarted(false);
    } else {
      const nextIndex = sectionIndex + 1;
      setSectionIndex(nextIndex); setSeconds(sectionInfo[nextIndex].time * 60);
    }
  };
  const playAudio = () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(mockExamData.listening.transcript);
    utterance.lang = "en-US"; utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };
  const toggleRecording = async () => {
    if (recording) { mediaRecorder.current?.stop(); setRecording(false); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunks.current = [];
      recorder.ondataavailable = (event) => event.data.size && chunks.current.push(event.data);
      recorder.onstop = () => { const blob = new Blob(chunks.current, { type: "audio/webm" }); setAudioUrl(URL.createObjectURL(blob)); stream.getTracks().forEach((track) => track.stop()); };
      mediaRecorder.current = recorder; recorder.start(); setRecording(true);
    } catch { alert("Microphone ruxsati berilmadi yoki qurilma topilmadi."); }
  };

  const calculateListening = () => mockExamData.listening.questions.filter((q) => answers[q.id] === q.answer).length * 5;
  const calculateReading = () => mockExamData.reading.questions.filter((q) => answers[q.id] === q.answer).length * 5;
  const lScore = calculateListening();
  const rScore = calculateReading();
  const average = Math.round((lScore + rScore + Number(rubrics.writing) + Number(rubrics.speaking)) / 4);
  const ceftLevel = average < 38 ? "Below B1" : average <= 50 ? "B1" : average <= 64 ? "B2" : "C1";
  if (finished) {
    return (
      <main className="mx-auto max-w-3xl text-center">
        <section className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-8 card-shadow dark:border-slate-800 dark:bg-slate-900">
          <div className="absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 rounded-full bg-violet-400/20 blur-3xl" />
          <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-amber-300 bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-xl"><Award size={38} /></span>
          <p className="mt-5 text-xs font-black uppercase tracking-[0.22em] text-violet-600">CEFR natija sertifikati</p>
          <h1 className="mt-2 text-5xl font-black text-slate-900 dark:text-white">{ceftLevel}</h1>
          <p className="mt-2 text-lg font-bold text-slate-500">O‘rtacha ball: {average}/75</p>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">{[["Listening", lScore], ["Reading", rScore], ["Writing", rubrics.writing], ["Speaking", rubrics.speaking]].map(([label, value]) => <div key={label} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="text-xs text-slate-400">{label}</p><p className="mt-1 text-2xl font-black text-slate-900 dark:text-white">{value}</p></div>)}</div>
          <button onClick={() => { reportedResult.current = false; setFinished(false); setStarted(false); setAnswers({}); setWritingText(""); }} className="mx-auto mt-7 flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-black text-white dark:bg-violet-600"><RotateCcw size={16} /> Yangi urinish</button>
        </section>
      </main>
    );
  }

  if (!started) return (
    <main>
      <div><p className="text-xs font-black uppercase tracking-[0.18em] text-violet-600">Interactive simulator</p><h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">CEFR Mock imtihon</h1></div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <button onClick={() => { setMode("full"); }} className={`rounded-[28px] border p-6 text-left card-shadow ${mode === "full" ? "border-violet-500 bg-violet-50 dark:bg-violet-500/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}><span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-600 text-white"><Award size={23} /></span><h2 className="mt-5 text-xl font-black text-slate-900 dark:text-white">Full Exam</h2><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Listening → Reading → Writing → Speaking</p><p className="mt-4 text-xs font-black text-violet-600">Taxminan 180 daqiqa</p></button>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 card-shadow dark:border-slate-800 dark:bg-slate-900"><h2 className="text-xl font-black text-slate-900 dark:text-white">Practice skill</h2><div className="mt-4 grid grid-cols-2 gap-2">{sectionInfo.map((item) => <button key={item.id} onClick={() => { setMode("practice"); startExam(item.id); }} className="rounded-xl border border-slate-200 py-3 text-xs font-black text-slate-600 hover:border-violet-400 dark:border-slate-700 dark:text-slate-300">{item.label}<br/><span className="text-slate-400">{item.time}m</span></button>)}</div></div>
      </div>
      {mode === "full" && <button onClick={() => startExam()} className="mt-5 flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-black text-white"><Play size={17} /> Full examni boshlash</button>}
    </main>
  );

  const totalQuestions = section.id === "listening" ? mockExamData.listening.questions : section.id === "reading" ? mockExamData.reading.questions : [];
  return (
    <main>
      <header className="sticky top-[74px] z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 card-shadow dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">{sectionInfo.map((item, index) => <button key={item.id} onClick={() => setSectionIndex(index)} className={`rounded-lg px-3 py-2 text-xs font-black ${index === sectionIndex ? "bg-violet-600 text-white" : "text-slate-400"}`}>{item.label}</button>)}</div>
        <div className="flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-sm font-black text-white"><Clock3 size={15} className="text-violet-300" /> {formatTime(seconds)}</div>
      </header>

      {section.id === "listening" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[240px_1fr]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><p className="text-xs font-black uppercase text-slate-400">Audio</p><button onClick={playAudio} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-black text-white"><Volume2 size={17} /> TTS audio</button><div className="mt-5 grid grid-cols-5 gap-2">{mockExamData.listening.questions.map((q, i) => <button key={q.id} className={`grid aspect-square place-items-center rounded-lg text-xs font-black ${answers[q.id] !== undefined ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400 dark:bg-slate-800"}`}>{i + 1}</button>)}</div></aside>
          <section className="rounded-[28px] border border-slate-200 bg-white p-5 card-shadow dark:border-slate-800 dark:bg-slate-900"><p className="text-xs font-black text-violet-600">Listening • Part 1–6 sample</p>{mockExamData.listening.questions.map((q, i) => <div key={q.id} className="mt-5 border-t border-slate-100 pt-5 first:border-0 first:pt-0 dark:border-slate-800"><p className="text-sm font-black text-slate-900 dark:text-white">{i + 1}. {q.text}</p><div className="mt-3 grid gap-2 sm:grid-cols-3">{q.options.map((option, index) => <button key={option} onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: index }))} className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold ${answers[q.id] === index ? "border-violet-500 bg-violet-50 text-violet-700 dark:bg-violet-500/10" : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"}`}>{option}</button>)}</div></div>)}</section>
        </div>
      )}

      {section.id === "reading" && (
        <div className="mt-5 grid min-h-[520px] gap-5 lg:grid-cols-2">
          <article className="scrollbar-thin rounded-[28px] border border-slate-200 bg-white p-6 card-shadow overflow-y-auto dark:border-slate-800 dark:bg-slate-900"><p className="text-xs font-black uppercase text-violet-600">Reading passage</p><h2 className="mt-3 text-xl font-black text-slate-900 dark:text-white">Bees in the city</h2><p className="mt-5 text-sm leading-8 text-slate-600 dark:text-slate-300">{mockExamData.reading.passage}</p></article>
          <article className="scrollbar-thin rounded-[28px] border border-slate-200 bg-white p-5 card-shadow overflow-y-auto dark:border-slate-800 dark:bg-slate-900">{mockExamData.reading.questions.map((q, i) => <div key={q.id} className="mb-5 rounded-2xl border border-slate-100 p-4 dark:border-slate-800"><p className="text-sm font-black text-slate-900 dark:text-white">{i + 1}. {q.text}</p><div className="mt-3 grid gap-2">{q.options.map((option, index) => <button key={option} onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: index }))} className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold ${answers[q.id] === index ? "border-violet-500 bg-violet-50 text-violet-700 dark:bg-violet-500/10" : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"}`}>{option}</button>)}</div></div>)}</article>
        </div>
      )}

      {section.id === "writing" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[220px_1fr]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">{mockExamData.writing.tasks.map((task, i) => <button key={task.id} onClick={() => setWritingIndex(i)} className={`mb-1 w-full rounded-xl p-3 text-left ${writingIndex === i ? "bg-violet-50 dark:bg-violet-500/10" : ""}`}><b className="block text-sm text-slate-900 dark:text-white">{task.title}</b><span className="text-xs text-slate-400">{task.target} words</span></button>)}</aside>
          <section className="rounded-[28px] border border-slate-200 bg-white p-5 card-shadow dark:border-slate-800 dark:bg-slate-900"><p className="text-xs font-black text-violet-600">{mockExamData.writing.tasks[writingIndex].title}</p><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{mockExamData.writing.tasks[writingIndex].prompt}</p><textarea value={writingText} onChange={(e) => setWritingText(e.target.value)} placeholder="Javobingizni shu yerga yozing..." className="mt-5 min-h-72 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" /><div className="mt-3 flex items-center justify-between"><span className="text-xs font-black text-slate-400">{writingText.trim() ? writingText.trim().split(/\s+/).length : 0} words • Target {mockExamData.writing.tasks[writingIndex].target}</span><button onClick={() => alert(mockExamData.writing.tasks[writingIndex].model)} className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-black text-white dark:bg-violet-600">Model answer</button></div></section>
        </div>
      )}

      {section.id === "speaking" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_280px]">
          <section className="rounded-[28px] border border-slate-200 bg-white p-6 card-shadow dark:border-slate-800 dark:bg-slate-900"><span className="rounded-full bg-violet-100 px-3 py-1 text-[10px] font-black text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">{mockExamData.speaking.cards[speakingIndex].part}</span><h2 className="mt-5 text-xl font-black text-slate-900 dark:text-white">{mockExamData.speaking.cards[speakingIndex].prompt}</h2><div className="mt-6 flex flex-wrap gap-3"><button onClick={toggleRecording} className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-black text-white ${recording ? "bg-red-500" : "bg-violet-600"}`}>{recording ? <Square size={16} /> : <Mic size={17} />} {recording ? "Yozishni to‘xtatish" : "Javobni yozish"}</button>{audioUrl && <audio controls src={audioUrl} />}</div><div className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="text-[10px] font-black uppercase text-slate-400">C1 sample response</p><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{mockExamData.speaking.cards[speakingIndex].sample}</p></div></section>
          <aside className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">{mockExamData.speaking.cards.map((card, i) => <button key={card.id} onClick={() => setSpeakingIndex(i)} className={`mb-2 w-full rounded-xl p-3 text-left text-xs font-black ${speakingIndex === i ? "bg-violet-600 text-white" : "bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>{card.part}</button>)}</aside>
        </div>
      )}

      {section.id === "writing" && (
        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 card-shadow dark:border-slate-800 dark:bg-slate-900"><p className="text-xs font-black text-slate-400">Writing self-score</p><input type="range" min="0" max="75" value={rubrics.writing} onChange={(e) => setRubrics((prev) => ({ ...prev, writing: Number(e.target.value) }))} className="mt-3 w-full accent-violet-600" /><b className="text-sm text-slate-900 dark:text-white">{rubrics.writing}/75</b></section>
      )}
      {section.id === "speaking" && (
        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 card-shadow dark:border-slate-800 dark:bg-slate-900"><p className="text-xs font-black text-slate-400">Speaking self-score</p><input type="range" min="0" max="75" value={rubrics.speaking} onChange={(e) => setRubrics((prev) => ({ ...prev, speaking: Number(e.target.value) }))} className="mt-3 w-full accent-violet-600" /><b className="text-sm text-slate-900 dark:text-white">{rubrics.speaking}/75</b></section>
      )}

      <footer className="mt-5 flex items-center justify-between"><button onClick={() => setSectionIndex((value) => Math.max(0, value - 1))} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-black text-slate-600 dark:border-slate-700 dark:text-slate-300"><ChevronLeft size={16} /> Oldingi</button><button onClick={nextSection} className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-black text-white">{sectionIndex === 3 || mode === "practice" ? "Natijani ko‘rish" : "Keyingi bo‘lim"} <ChevronRight size={16} /></button></footer>
    </main>
  );
}
