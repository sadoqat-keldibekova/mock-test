import { useState } from "react";
import { X, Trophy, Lock, CheckCircle2, Pencil, UserRound, Save } from "lucide-react";

const emptyProfile = { name: "", email: "", phone: "", level: "A1", goal: "" };

export default function ProfileModal({ open, onClose, scores, profile, onSave, lang = "uz" }) {
  const [editing, setEditing] = useState(!profile);
  const [form, setForm] = useState(profile || emptyProfile);
  const [error, setError] = useState("");

  if (!open) return null;
  const levels = ["A1", "A2", "B1", "B2", "C1"];
  const completed = Object.keys(scores || {}).length;
  const isUzbek = lang === "uz";
  const copy = isUzbek ? {
    profile: "Talaba profili", create: "Profil yaratish", edit: "Profilni tahrirlash",
    name: "Ism familiya", email: "Email", phone: "Telefon", level: "Hozirgi daraja",
    goal: "O'rganish maqsadi", goalPlaceholder: "Masalan: B2 darajaga chiqish",
    save: "Profilni saqlash", cancel: "Bekor qilish", required: "Ism familiya kiritilishi shart.",
    currentLevel: "Joriy daraja", path: "CEFR yo‘li", mocks: "Yakunlangan mock",
    days: "Haftalik kunlar", editButton: "Ma'lumotlarni tahrirlash", noProfile: "Profil hali yaratilmagan."
  } : {
    profile: "Student profile", create: "Create profile", edit: "Edit profile",
    name: "Full name", email: "Email", phone: "Phone", level: "Current level",
    goal: "Learning goal", goalPlaceholder: "For example: Reach B2",
    save: "Save profile", cancel: "Cancel", required: "Full name is required.",
    currentLevel: "Current level", path: "CEFR journey", mocks: "Completed mocks",
    days: "Weekly days", editButton: "Edit information", noProfile: "No profile has been created yet."
  };
  const currentLevelIndex = levels.indexOf(profile?.level || "A1");
  const initials = profile?.name
    ? profile.name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join("").toUpperCase()
    : "U";

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };
  const saveProfile = (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setError(copy.required);
      return;
    }
    onSave?.({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      level: form.level,
      goal: form.goal.trim()
    });
    setEditing(false);
  };
  const closeModal = () => {
    setForm(profile || emptyProfile);
    setEditing(!profile);
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-sm" onMouseDown={closeModal}>
      <aside className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl dark:bg-slate-900" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-600">{copy.profile}</p>
            <h2 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">{editing ? (profile ? copy.edit : copy.create) : profile?.name}</h2>
          </div>
          <button onClick={closeModal} className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800"><X size={18} /></button>
        </div>

        {editing ? (
          <form onSubmit={saveProfile} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-black text-slate-500 dark:text-slate-300">{copy.name}<input value={form.name} onChange={(e) => updateField("name", e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
              <label className="text-xs font-black text-slate-500 dark:text-slate-300">{copy.level}<select value={form.level} onChange={(e) => updateField("level", e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white">{levels.map((level) => <option key={level}>{level}</option>)}</select></label>
              <label className="text-xs font-black text-slate-500 dark:text-slate-300">{copy.email}<input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
              <label className="text-xs font-black text-slate-500 dark:text-slate-300">{copy.phone}<input value={form.phone} onChange={(e) => updateField("phone", e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
            </div>
            <label className="block text-xs font-black text-slate-500 dark:text-slate-300">{copy.goal}<textarea rows="3" value={form.goal} onChange={(e) => updateField("goal", e.target.value)} placeholder={copy.goalPlaceholder} className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-violet-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
            {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
            <div className="flex gap-3">
              <button type="submit" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-black text-white"><Save size={16} /> {copy.save}</button>
              {profile && <button type="button" onClick={() => { setForm(profile); setEditing(false); setError(""); }} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-black text-slate-600 dark:border-slate-700 dark:text-slate-300">{copy.cancel}</button>}
            </div>
          </form>
        ) : profile ? (
          <>
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-5 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-white/30 bg-white/15 text-xl font-black">{initials}</span>
                  <div><p className="text-sm opacity-75">{copy.currentLevel}</p><p className="mt-1 text-3xl font-black">{profile.level}</p></div>
                </div>
                <Trophy size={36} className="text-amber-300" />
              </div>
              <div className="mt-5 h-2 rounded-full bg-white/20"><div className="h-full rounded-full bg-amber-300" style={{ width: `${Math.max(12, ((currentLevelIndex + 1) / levels.length) * 100)}%` }} /></div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {profile.email && <div className="rounded-2xl border border-slate-200 p-4 text-sm dark:border-slate-700"><p className="text-xs font-black text-slate-400">{copy.email}</p><p className="mt-1 break-all font-bold text-slate-700 dark:text-slate-200">{profile.email}</p></div>}
              {profile.phone && <div className="rounded-2xl border border-slate-200 p-4 text-sm dark:border-slate-700"><p className="text-xs font-black text-slate-400">{copy.phone}</p><p className="mt-1 font-bold text-slate-700 dark:text-slate-200">{profile.phone}</p></div>}
            </div>
            {profile.goal && <div className="mt-3 rounded-2xl bg-violet-50 p-4 text-sm leading-6 text-slate-700 dark:bg-violet-500/10 dark:text-slate-300"><p className="text-xs font-black uppercase text-violet-600">{copy.goal}</p><p className="mt-2">{profile.goal}</p></div>}
            <button onClick={() => setEditing(true)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 py-3 text-sm font-black text-violet-700 dark:border-violet-500/30 dark:text-violet-300"><Pencil size={16} /> {copy.editButton}</button>

            <div className="mt-6">
              <h3 className="text-sm font-black text-slate-900 dark:text-white">{copy.path}</h3>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {levels.map((level, i) => (
                  <div key={level} className={`grid aspect-square place-items-center rounded-xl text-xs font-black ${i < currentLevelIndex ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" : i === currentLevelIndex ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300" : "bg-slate-100 text-slate-400 dark:bg-slate-800"}`}>
                    {i < currentLevelIndex ? <CheckCircle2 size={16} /> : i === currentLevelIndex ? level : <Lock size={13} />}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"><p className="text-2xl font-black text-slate-900 dark:text-white">{completed}</p><p className="text-xs font-bold text-slate-500">{copy.mocks}</p></div>
              <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700"><p className="text-2xl font-black text-slate-900 dark:text-white">5/7</p><p className="text-xs font-bold text-slate-500">{copy.days}</p></div>
            </div>

            {Object.entries(scores || {}).length > 0 && (
              <div className="mt-5 space-y-2">
                {Object.entries(scores).map(([name, score]) => (
                  <div key={name} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm dark:bg-slate-800"><span className="font-bold text-slate-600 dark:text-slate-300">{name}</span><b>{score}/75</b></div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="mt-6 rounded-2xl border border-slate-200 p-6 text-center dark:border-slate-700">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300"><UserRound size={28} /></span>
            <p className="mt-4 text-sm text-slate-500">{copy.noProfile}</p>
          </div>
        )}
      </aside>
    </div>
  );
}
