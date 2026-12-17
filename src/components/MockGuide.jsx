import { useState } from "react";
import { Clock3, Headphones, BookOpenText, PencilLine, Mic2 } from "lucide-react";
import ScoreCalculator from "./ScoreCalculator";

const sections = [
  { id: 1, title: "LISTENING", short: "Listening", time: "45 Min", questions: "35", icon: Headphones, color: "violet", parts: [
    ["Part 1", "8 q", "Short conversations • 3 options", { label: "Conversation", title: "Library opening hours", text: "Guide: The library is open from 8 in the morning until 8 in the evening. Quiet study rooms can be reserved online.", question: "What time does the library close?", options: ["At 6 pm", "At 7 pm", "At 8 pm"], answer: 2, explanation: "The speaker says the library is open until 8 in the evening.", moreExamples: [{ label: "Conversation", title: "Buying a train ticket", text: "Clerk: A one-way ticket to York costs £18. A return ticket is £30, and students receive a 10% discount.", question: "How much does a return ticket cost?", options: ["£18", "£30", "£27"], answer: 1, explanation: "The clerk clearly says a return ticket costs £30." }] }],
    ["Part 2", "6 q", "Monologue gap-filling", { label: "Monologue", title: "City sports centre", text: "The sports centre has a new swimming pool. Visitors should collect their pass from reception and leave bags in locker number ___ .", question: "Complete the missing information.", options: ["12", "24", "42"], answer: 1, explanation: "The speaker gives locker number 24.", moreExamples: [{ label: "Monologue", title: "Conference registration", text: "The conference begins at 9:30. Participants should collect their badges at the main desk and then enter room ___ .", question: "Which room should participants enter?", options: ["B2", "C4", "D1"], answer: 0, explanation: "The speaker says participants should enter room B2." }] }],
    ["Part 3", "4 q", "4 speakers matched to opinions", { label: "Four speakers", title: "Choosing a course", text: "Speaker A: I prefer practical lessons. Speaker B: I need a course with flexible hours. Speaker C: The tutor's experience matters most. Speaker D: I want a small class.", question: "Who values flexible study hours?", options: ["Speaker A", "Speaker B", "Speaker C", "Speaker D"], answer: 1, explanation: "Speaker B explicitly says they need flexible hours.", moreExamples: [{ label: "Four speakers", title: "Choosing a holiday", text: "Speaker A: I want a quiet beach. Speaker B: I prefer a lively city. Speaker C: I need affordable accommodation. Speaker D: I want lots of outdoor activities.", question: "Who is most concerned about cost?", options: ["Speaker A", "Speaker B", "Speaker C", "Speaker D"], answer: 2, explanation: "Speaker C mentions affordable accommodation." }] }],
    ["Part 4", "5 q", "Match heard information", { label: "Information matching", title: "Museum visit", text: "The science exhibition starts at 10:30. The art gallery is free on Tuesdays. The café closes at 4:00. The gift shop is beside the main entrance.", question: "Which information is about the café?", options: ["Starts at 10:30", "Free on Tuesdays", "Closes at 4:00", "Beside the entrance"], answer: 2, explanation: "The café is the item that closes at 4:00.", moreExamples: [{ label: "Information matching", title: "Airport facilities", text: "The pharmacy opens at 7:00. The currency exchange is near Gate 8. The luggage storage costs £6. The café is on the second floor.", question: "Where is the café?", options: ["Near Gate 8", "On the second floor", "At 7:00", "£6"], answer: 1, explanation: "The speaker says the café is on the second floor." }] }],
    ["Part 5", "6 q", "Longer conversations • MCQ", { label: "Long conversation", title: "Planning a weekend trip", text: "Anna: Shall we take the train or drive? Ben: The train is quicker, but it is more expensive. Anna: Let's choose the train and book seats for Saturday morning.", question: "Why do they choose the train?", options: ["It is cheaper", "It is quicker", "It has more seats"], answer: 1, explanation: "Ben says the train is quicker, and Anna accepts that option.", moreExamples: [{ label: "Long conversation", title: "Changing a doctor's appointment", text: "Patient: Can I move my appointment from Tuesday? Receptionist: Thursday morning is free, but the afternoon is fully booked. Patient: Thursday at 10 would be perfect.", question: "Why does the patient choose Thursday morning?", options: ["It is the only available time", "Thursday afternoon is booked", "The patient works on Tuesday"], answer: 1, explanation: "The receptionist says Thursday afternoon is fully booked." }] }],
    ["Part 6", "6 q", "Lecture note completion", { label: "Lecture", title: "Urban gardens", text: "Urban gardens help cities by improving air quality and providing habitats for insects. However, the most successful projects require regular watering and careful ___ management.", question: "Complete the note.", options: ["soil", "traffic", "weather"], answer: 0, explanation: "The missing word is soil, because garden projects need careful soil management.", moreExamples: [{ label: "Lecture", title: "Sleep and memory", text: "Researchers have found that sleep helps the brain organise new information. A lack of sleep can reduce concentration and weaken ___ recall.", question: "Complete the note.", options: ["memory", "physical", "social"], answer: 0, explanation: "The lecture links poor sleep with weaker memory recall." }] }]
  ], tip: "Eng qiyin qismlar: Part 3, 4 va 6. Paraphrase va distractor so‘zlarga e’tibor bering." },
  { id: 2, title: "READING", short: "Reading", time: "60 Min", questions: "35", icon: BookOpenText, color: "cyan", parts: [
    ["Part 1", "6 q", "One-word gap filling", { label: "Gap filling", title: "A community garden", text: "The garden opened in spring. Volunteers grow vegetables and share them with local ___.", question: "Choose the missing word.", options: ["families", "weather", "buses"], answer: 0, explanation: "The passage says volunteers share vegetables with local families.", moreExamples: [{ label: "Gap filling", title: "A local library", text: "The library has a quiet reading room, free internet and a large collection of children's ___.", question: "Choose the missing word.", options: ["books", "cars", "meals"], answer: 0, explanation: "A library normally has a collection of books." }] }],
    ["Part 2", "8 q", "Match needs to 10 short texts", { label: "Matching", title: "Finding a language club", text: "Text A: A weekly club for beginners who want relaxed conversation. Text B: An advanced group focusing on debates and presentations.", question: "Which text suits a beginner who wants relaxed conversation?", options: ["Text A", "Text B", "Neither text"], answer: 0, explanation: "Text A explicitly describes a beginner conversation club.", moreExamples: [{ label: "Matching", title: "Choosing a fitness class", text: "Text A: A gentle yoga class for complete beginners. Text B: A fast-paced circuit session for experienced athletes.", question: "Which text suits an experienced athlete?", options: ["Text A", "Text B", "Neither text"], answer: 1, explanation: "Text B describes a demanding session for experienced athletes." }] }],
    ["Part 3", "6 q", "Headings for paragraphs", { label: "Heading matching", title: "How cities use rooftop gardens", text: "Rooftop gardens can reduce heat, absorb rainwater and create small habitats for insects. They also offer residents a pleasant space to relax.", question: "Which heading best matches the paragraph?", options: ["Benefits for city life", "A history of roofs", "How to paint a building"], answer: 0, explanation: "The paragraph explains several benefits of rooftop gardens.", moreExamples: [{ label: "Heading matching", title: "The rise of online museums", text: "Digital museums allow visitors to explore collections from home. They may also offer videos, interviews and interactive maps.", question: "Which heading best matches the paragraph?", options: ["A new way to visit museums", "The cost of building museums", "Famous painters"], answer: 0, explanation: "The paragraph focuses on a new digital way of visiting museums." }] }],
    ["Part 4", "9 q", "Long text MCQ & T / F / NG", { label: "Long passage", title: "Urban beekeeping", text: "Urban beekeeping has become popular because rooftop gardens can provide flowers for bees. Experts warn that poorly managed hives may compete with native pollinators. Responsible beekeepers monitor colony health and avoid overstocking an area.", question: "Why might urban beekeeping create a problem?", options: ["It uses too much water", "Hives may compete with native pollinators", "It reduces rooftop gardens"], answer: 1, explanation: "The passage says poorly managed hives may compete with native pollinators.", moreExamples: [{ label: "Long passage", title: "A four-day workweek", text: "Some companies have introduced a four-day workweek. Early studies suggest employees may feel less stressed, but researchers still need more evidence about long-term productivity.", question: "What is the main limitation of the current research?", options: ["It only studies office workers", "It has not proved long-term productivity effects", "It focuses on salaries"], answer: 1, explanation: "The passage says more evidence is needed about long-term productivity." }] }],
    ["Part 5", "6 q", "Summary completion & questions", { label: "Summary", title: "A change in transport", text: "Many commuters now use bicycles because they are affordable and help reduce traffic. However, safe cycle lanes are essential for encouraging more people to ride.", question: "Complete the summary: Safe cycle lanes can encourage more people to ___.", options: ["drive", "ride", "walk"], answer: 1, explanation: "The passage says safe cycle lanes encourage people to ride.", moreExamples: [{ label: "Summary", title: "Protecting a coastal town", text: "The town has built sea walls and restored dunes to reduce flooding. Local officials say long-term protection will require regular maintenance.", question: "Complete the summary: Long-term protection requires regular ___.", options: ["maintenance", "tourism", "construction"], answer: 0, explanation: "The passage explicitly says regular maintenance is needed." }] }]
  ], tip: "Avval heading va so‘roqni o‘qing, keyin passage ichidan mos ma’noni izlang." },
  { id: 3, title: "WRITING", short: "Writing", time: "60 Min", questions: "3 tasks", icon: PencilLine, color: "amber", parts: [
    ["Task 1.1", "50 words", "Informal email to a friend", { label: "Informal email", title: "Recommend a place", text: "Write an email to a friend recommending a place you recently visited. Mention what you did and why you enjoyed it.", sample: "Hi Sam,\n\nI recently visited the new science museum and I think you would love it. We tried the interactive experiments and watched a planetarium show.\n\nBest, Alex", moreExamples: [{ label: "Informal email", title: "Invite a friend to an event", text: "Write an email inviting a friend to a local festival. Include the date, an activity you will do together, and why it will be enjoyable.", sample: "Hi Maya,\n\nThere is a food festival in the city centre on Saturday. We could try dishes from different countries and listen to live music. It would be a fun day out!\n\nSee you, Alex" }] }],
    ["Task 1.2", "120–150", "Formal email / complaint / inquiry", { label: "Formal letter", title: "Improve bicycle safety", text: "Write a formal letter to a local council about improving bicycle safety near your school or workplace.", sample: "Dear Sir or Madam,\n\nI am writing to draw attention to the risks faced by cyclists near our school. Dedicated cycle lanes and clearer warning signs would make the route safer.\n\nYours faithfully,\nAlex", moreExamples: [{ label: "Formal letter", title: "Request better library facilities", text: "Write a formal letter to your local library requesting longer opening hours and more study rooms.", sample: "Dear Sir or Madam,\n\nI am writing to request longer opening hours and additional study rooms at the central library. Many students need a quiet place to work after school.\n\nYours faithfully,\nAlex" }] }],
    ["Task 2", "180–200", "Essay: opinion, pros-cons, discussion or solution", { label: "Opinion essay", title: "Artificial intelligence at work", text: "Some people believe artificial intelligence will mainly reduce jobs. Others think it will create more opportunities. Discuss both views and give your opinion.", sample: "Artificial intelligence has changed discussions about the future of work. Automation may remove repetitive tasks, but it also creates roles in development, analysis and regulation. In my view, responsible training and planning will determine whether society receives more benefits than disadvantages.", moreExamples: [{ label: "Discussion essay", title: "Online learning", text: "Some people believe online learning is more effective than classroom learning. Others disagree. Discuss both views and give your opinion.", sample: "Online learning offers flexibility and access to recorded lessons, but classroom learning provides immediate feedback and stronger social interaction. In my opinion, a blended approach can combine the advantages of both methods." }] }]
  ], tip: "Grading: Task Achievement • Coherence/Cohesion • Lexical Resource • Grammar Range/Accuracy." },
  { id: 4, title: "SPEAKING", short: "Speaking", time: "15 Min", questions: "4 parts", icon: Mic2, color: "emerald", parts: [
    ["Part 1.1", "~2 min", "Personal questions", { label: "Personal question", title: "Films", text: "What kind of films do you enjoy?", sample: "I usually prefer thought-provoking dramas because they stay with me after the credits. I also enjoy intelligent comedies.", moreExamples: [{ label: "Personal question", title: "Travel", text: "Do you prefer travelling alone or with other people?", sample: "I usually prefer travelling with friends because we can share experiences and make decisions together. However, travelling alone can be useful when I want more freedom." }] }],
    ["Part 1.2", "~3 min", "Picture description & comparison", { label: "Picture comparison", title: "Two different places", text: "Describe and compare two pictures: a crowded city bus and a quiet countryside road.", sample: "The city scene is energetic and practical, whereas the countryside road suggests freedom and tranquility. Both represent different ways people connect with their surroundings.", moreExamples: [{ label: "Picture comparison", title: "Studying at home and in a library", text: "Describe and compare a student studying at home and another studying in a library.", sample: "The home scene looks comfortable and flexible, while the library seems quieter and more structured. Both settings can support learning, but they offer different levels of distraction." }] }],
    ["Part 2", "~5 min", "Situation, analysis & solution", { label: "Situation and solution", title: "Reducing plastic waste", text: "Your community wants to reduce plastic waste. Discuss the problem and propose a practical solution.", sample: "A deposit system for bottles would give people a financial incentive to recycle. Public recycling points should also be easy to find and use.", moreExamples: [{ label: "Situation and solution", title: "Improving a busy bus route", text: "A bus route is often late and overcrowded. Discuss the problem and propose a practical solution.", sample: "The council could add more buses at peak times and create a live timetable. Clearer information would help passengers plan their journeys." }] }],
    ["Part 3", "~5 min", "Abstract discussion with position", { label: "Abstract discussion", title: "Personal transport", text: "Do the benefits of reducing personal transport outweigh the disadvantages?", sample: "There are clear environmental advantages, but policies must remain accessible. Public transport should be reliable and affordable before restrictions are introduced.", moreExamples: [{ label: "Abstract discussion", title: "Technology in education", text: "Can technology improve education, or does it create more distractions?", sample: "Technology can provide flexible access to information and useful practice. However, it can also distract learners, so teachers should set clear limits and use digital tools purposefully." }] }]
  ], tip: "Qisqa javobga ortiq e’tibor bermang; sabab, misol va muqobil nuqtai nazar kiriting." }
];

const sectionGuides = [
  [
    { action: "Qisqa conversationni tinglang, savolni aniqlang va 3 ta variantdan eng mosini tanlang.", focus: "Speakerning aniq javobi, vaqt yoki raqam, va variantlarda yashirin sinonimlarga e’tibor bering." },
    { action: "Monologni tinglang va bo‘sh joyga mos so‘z yoki raqamni aniqlang.", focus: "Kontekst, oldingi va keyingi so‘zlar hamda talaffuzdagi raqamlarni aniq ajrating." },
    { action: "Har bir speakerning fikrini qisqa qayd qiling va savol bilan moslashtiring.", focus: "Bir speakerning fikri boshqa speakerning so‘zi bilan aralashmasligi uchun asosiy kalit so‘zlarni belgilang." },
    { action: "Audio ichidagi ma’lumotni berilgan kategoriya yoki joy bilan moslashtiring.", focus: "Xuddi shunday ma’nodagi sinonimlar va bir-biriga yaqin bo‘lgan raqamlarni farqlang." },
    { action: "Uzun conversationni tinglang, speakerlarning qarori va sababini aniqlang.", focus: "Qaror, sabab, istisno va speakerlarning fikri o‘zgargan joylarni kuzating." },
    { action: "Lecturedagi asosiy fikr va bo‘sh joy oldidagi kontekstni tinglang.", focus: "Kontekstga mos so‘z turi, lecturedagi ketma-ketlik va paraphrasega e’tibor bering." }
  ],
  [
    { action: "Savolni o‘qing, passage ichidagi bo‘sh joyga grammatik va ma’noga mos bitta so‘z tanlang.", focus: "So‘z turi, oldingi va keyingi so‘zlar hamda passage ichidagi sinonimlarga e’tibor bering." },
    { action: "Har bir qisqa textning ehtiyojini aniqlang va savol bilan mos textni tanlang.", focus: "Textdagi asosiy maqsad, shaxsning ehtiyoji va “neither” variantining qo‘llanishini farqlang." },
    { action: "Paragraphning asosiy fikrini aniqlang va eng aniq headingni tanlang.", focus: "Misollar va tafsilotlar heading emas; umumiy asosiy fikrga e’tibor bering." },
    { action: "Savolni o‘qing, passage ichidagi mos jumlani toping va MCQ yoki T/F/NG javobini belgilang.", focus: "Not Given javobini, passagega kiritilgan fikrni va so‘zlarning sinonimlarini aniq ajrating." },
    { action: "Summarydagi bo‘sh joyni passage bilan solishtirib, ma’noga mos so‘z yoki javobni tanlang.", focus: "Summaryning so‘zlari passage bilan aynan mos kelmasligi mumkin; ma’no va ketma-ketlikni tekshiring." }
  ],
  [
    { action: "Promptni tahlil qiling, qisqa email uchun aniq sabab, faoliyat va his-tuyg‘ularni yozing.", focus: "Informal salom va xulosa, 50 so‘zga yaqin hajm, tabiiy leksika va aniq tavsiya." },
    { action: "Formal letterning maqsadini aniqlang, muammo va takliflarni tartibli yozing.", focus: "Formal salom/xulosa, sabablar, konkret takliflar va 120–150 so‘z hajmi." },
    { action: "Ikki nuqtai nazarni tahlil qiling, argumentlar va shaxsiy fikringizni paragraphlarga ajratib yozing.", focus: "Maqsad, muvozanatli argument, misollar, izchil bog‘lovchilar va 180–200 so‘z hajmi." }
  ],
  [
    { action: "Savolga qisqa, tabiiy va batafsil javob bering; javobingizni sabab yoki misol bilan davom ettiring.", focus: "Qisqa javobni to‘xtatmang, aniq talaffuz va fikrning mantiqiy rivojlanishiga e’tibor bering." },
    { action: "Ikki rasmni tasvirlang, o‘xshashlik va farqlarni aniq ifodalab, misollar bilan taqqoslang.", focus: "Rasmdagi aniq tafsilotlar, compare/contrast so‘zlari va umumiy mavzu." },
    { action: "Muammoni tahlil qiling, amaliy yechimni taklif qiling va yechimning foydasini tushuntiring.", focus: "Muammo, sabab, yechim va natija ketma-ketligini saqlang." },
    { action: "Abstrakt savolga ikki tomonlama fikr bildiring, aniq pozitsiya tanlang va sabab bering.", focus: "Mantiqli argument, qarama-qarshi nuqtai nazar, misol va yakuniy xulosa." }
  ]
];

const englishGuides = [
  [
    { action: "Listen to the short conversation, identify the question and choose the best of three options.", focus: "Pay attention to the speaker's exact answer, times or numbers, and synonyms hidden in the options." },
    { action: "Listen to the monologue and identify the word or number that completes the missing information.", focus: "Use the context, surrounding words and precise pronunciation of numbers." },
    { action: "Summarise each speaker's opinion and match it to the question.", focus: "Keep the speakers' ideas separate and underline the key words that identify each opinion." },
    { action: "Match the information heard to the category or place provided.", focus: "Distinguish similar meanings and closely related numbers or dates." },
    { action: "Listen to the longer conversation and identify the speakers' decision and the reason.", focus: "Notice decisions, reasons, exceptions and places where the speakers change their minds." },
    { action: "Listen for the main idea and the context immediately before the missing word.", focus: "Check the required word type, the sequence of the lecture and paraphrasing." }
  ],
  [
    { action: "Read the question, then choose one word that fits both the grammar and meaning of the passage.", focus: "Check word type, surrounding words and synonyms in the passage." },
    { action: "Identify the need described in each short text and match it to the question.", focus: "Compare the main purpose, the person's need and the use of a “neither” option." },
    { action: "Identify the main idea of each paragraph and select the clearest heading.", focus: "Examples and details are not headings; focus on the general main idea." },
    { action: "Read the question, locate the matching sentence and choose the MCQ or T/F/NG answer.", focus: "Distinguish Not Given from a stated idea and recognise paraphrasing." },
    { action: "Compare the summary gap with the passage and choose the word or answer that fits the meaning.", focus: "Summary words may differ from the passage; check meaning and sequence." }
  ],
  [
    { action: "Analyse the prompt and write a short email with a clear reason, activity and personal reaction.", focus: "Use an informal greeting and closing, aim for about 50 words, and keep the tone natural." },
    { action: "Identify the purpose of the formal letter and organise the problem and proposed solutions clearly.", focus: "Use a formal greeting and closing, give concrete proposals and stay within 120–150 words." },
    { action: "Analyse both viewpoints, organise your arguments into paragraphs and give your own position.", focus: "Maintain a balanced argument, examples, cohesive links and a 180–200 word range." }
  ],
  [
    { action: "Answer the question naturally and extend your response with a reason or example.", focus: "Do not stop at a short answer; use clear pronunciation and develop your idea logically." },
    { action: "Describe both pictures, explain similarities and differences, and compare their overall atmosphere.", focus: "Use precise details, contrast language and a clear overall theme." },
    { action: "Analyse the problem, propose a practical solution and explain the likely result.", focus: "Keep a clear sequence: problem, reason, solution and result." },
    { action: "Discuss both sides of the abstract issue, choose a position and support it.", focus: "Use a logical argument, an alternative viewpoint, an example and a conclusion." }
  ]
];

const partDescriptions = [
  [
    ["Qisqa suhbatlar • 3 variant", "Short conversations • 3 options"],
    ["Monolog bo‘sh joylarni to‘ldirish", "Monologue gap-filling"],
    ["4 speakerning fikrini moslashtirish", "4 speakers matched to opinions"],
    ["Eshitilgan ma’lumotni moslashtirish", "Match heard information"],
    ["Uzun suhbat • MCQ", "Longer conversations • MCQ"],
    ["Ma’ruza yozuvini to‘ldirish", "Lecture note completion"]
  ],
  [
    ["Bitta so‘z bilan bo‘sh joyni to‘ldirish", "One-word gap filling"],
    ["10 qisqa textning ehtiyojini moslashtirish", "Match needs to 10 short texts"],
    ["Paragraphlarga sarlavha tanlash", "Headings for paragraphs"],
    ["Uzun text • MCQ va T/F/NG", "Long text MCQ & T / F / NG"],
    ["Xulosa to‘ldirish va savollar", "Summary completion & questions"]
  ],
  [
    ["Do‘stga norasmiy email", "Informal email to a friend"],
    ["Rasmiy email / shikoyat / so‘rov", "Formal email / complaint / inquiry"],
    ["Insho: fikr, afzalliklar yoki yechim", "Essay: opinion, pros-cons, discussion or solution"]
  ],
  [
    ["Shaxsiy savollar", "Personal questions"],
    ["Rasm tavsifi va taqqoslash", "Picture description & comparison"],
    ["Vaziyat, tahlil va yechim", "Situation, analysis & solution"],
    ["Abstrakt muhokama va pozitsiya", "Abstract discussion with position"]
  ]
];

const tipTranslations = [
  ["Eng qiyin qismlar: Part 3, 4 va 6. Paraphrase va distractor so‘zlarga e’tibor bering.", "The hardest parts are 3, 4 and 6. Pay attention to paraphrasing and distractor words."],
  ["Avval heading va so‘roqni o‘qing, keyin passage ichidan mos ma’noni izlang.", "Read the heading and question first, then search the passage for the matching meaning."],
  ["Baholash: Task Achievement • Coherence/Cohesion • Lexical Resource • Grammar Range/Accuracy.", "Grading: Task Achievement • Coherence/Cohesion • Lexical Resource • Grammar Range/Accuracy."],
  ["Qisqa javobga ortiq e’tibor bermang; sabab, misol va muqobil nuqtai nazar kiriting.", "Do not stop at a short answer; include a reason, example and alternative viewpoint."]
];

const uiCopy = {
  uz: {
    updated: "2025-yil oktabridan yangilangan", title: "CEFR Multilevel Mock Guide",
    partAbout: "Part haqida", how: "Bu part qanday?", howTo: "Qanday bajariladi?", focus: "Diqqat qilinadigan nuqta",
    exampleType: "Misol turi", example: "Misol", smallExample: "Kichik misol", model: "Model javob / namuna",
    correct: "To‘g‘ri javob!", incorrect: "Noto‘g‘ri javob.", tip: "Maslahat", weekPlan: "7-kunlik reja",
    weekTitle: "B2/C1 haftalik jadval", days: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"],
    tasks: ["Listening 45m", "Reading 60m", "Writing Task 1", "Writing Essay", "Speaking 15m", "Full mock", "Xato tahlili"]
  },
  en: {
    updated: "Updated post-Oct 2025", title: "CEFR Multilevel Mock Guide",
    partAbout: "About this part", how: "What is this part?", howTo: "How to complete it", focus: "What to watch for",
    exampleType: "Example type", example: "Example", smallExample: "Short example", model: "Model answer / sample",
    correct: "Correct answer!", incorrect: "Incorrect answer.", tip: "Pro tip", weekPlan: "7-day plan",
    weekTitle: "B2/C1 weekly schedule", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    tasks: ["Listening 45m", "Reading 60m", "Writing Task 1", "Writing Essay", "Speaking 15m", "Full mock", "Error review"]
  }
};

export default function MockGuide({ lang = "uz" }) {
  const [active, setActive] = useState(0);
  const [activePartIndex, setActivePartIndex] = useState(0);
  const [activeExampleIndex, setActiveExampleIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const section = sections[active];
  const Icon = section.icon;
  const isUzbek = lang === "uz";
  const copy = uiCopy[isUzbek ? "uz" : "en"];
  const activePart = section.parts[activePartIndex];
  const exampleSet = activePart[3];
  const example = activeExampleIndex === 0 ? exampleSet : exampleSet.moreExamples[activeExampleIndex - 1];
  const guide = (isUzbek ? sectionGuides : englishGuides)[active][activePartIndex];
  const chooseSection = (index) => {
    setActive(index);
    setActivePartIndex(0);
    setActiveExampleIndex(0);
    setSelectedAnswer(null);
  };
  const choosePart = (index) => {
    setActivePartIndex(index);
    setActiveExampleIndex(0);
    setSelectedAnswer(null);
  };
  const chooseExample = (index) => {
    setActiveExampleIndex(index);
    setSelectedAnswer(null);
  };

  return (
    <main>
      <div><p className="text-xs font-black uppercase tracking-[0.18em] text-violet-600">{copy.updated}</p><h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{copy.title}</h1></div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {sections.map((item, index) => { const ItemIcon = item.icon; return (
          <button key={item.id} onClick={() => chooseSection(index)} className={`rounded-2xl border p-4 text-left transition ${active === index ? "border-violet-500 bg-violet-50 dark:bg-violet-500/10" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
            <div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-violet-600 shadow-sm dark:bg-slate-800"><ItemIcon size={19} /></span><span className="text-xs font-black text-slate-400">0{item.id}</span></div>
            <p className="mt-4 text-lg font-black text-slate-900 dark:text-white">{item.title}</p><p className="mt-1 text-xs font-bold text-slate-400">{item.questions} • {item.time}</p>
          </button>
        ); })}
      </div>

      <section className="mt-5 overflow-hidden rounded-[28px] border border-slate-200 bg-white card-shadow dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 dark:border-slate-800"><div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-600 text-white"><Icon size={22} /></span><div><p className="text-xs font-black uppercase text-slate-400">{section.short}</p><h2 className="text-xl font-black text-slate-900 dark:text-white">{section.title}</h2></div></div><span className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300"><Clock3 size={14} /> {section.time}</span></div>
        <div className="grid gap-3 p-5 md:grid-cols-2 lg:grid-cols-3">{section.parts.map(([name, count], index) => <button key={name} onClick={() => choosePart(index)} className={`rounded-2xl border p-4 text-left transition ${activePartIndex === index ? "border-violet-500 bg-violet-50 dark:bg-violet-500/10" : "border-slate-200 hover:border-violet-300 dark:border-slate-700"}`}><div className="flex items-center justify-between"><b className="text-sm text-slate-900 dark:text-white">{name}</b><span className="rounded-full bg-violet-100 px-2 py-1 text-[10px] font-black text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">{count}</span></div><p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">{partDescriptions[active][index][isUzbek ? 0 : 1]}</p></button>)}</div>
        <div className="mx-5 mb-5 overflow-hidden rounded-[24px] border border-violet-200 bg-violet-50/60 dark:border-violet-500/20 dark:bg-violet-500/10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-200 p-5 dark:border-violet-500/20">
            <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-violet-600">{copy.partAbout} • {activePart[0]}</p><h3 className="mt-1 text-xl font-black text-slate-900 dark:text-white">{example.title}</h3></div>
            <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-black text-violet-600 shadow-sm dark:bg-slate-900">{activePart[1]}</span>
          </div>
          <div className="grid gap-4 p-5 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl bg-white p-4 dark:bg-slate-900">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{copy.how}</p>
              <p className="mt-2 text-sm font-bold leading-6 text-slate-700 dark:text-slate-300">{partDescriptions[active][activePartIndex][isUzbek ? 0 : 1]}</p>
              <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-slate-400">{copy.howTo}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{guide.action}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 dark:bg-slate-900">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{copy.focus}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{guide.focus}</p>
              <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-slate-400">{copy.exampleType}</p>
              <p className="mt-2 text-sm font-bold text-violet-700 dark:text-violet-300">{example.label}</p>
              <div className="mt-4 flex gap-2">{[exampleSet, ...exampleSet.moreExamples].map((item, index) => <button key={item.title} onClick={() => chooseExample(index)} className={`rounded-lg px-3 py-2 text-xs font-black ${activeExampleIndex === index ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"}`}>{copy.example} {index + 1}</button>)}</div>
            </div>
          </div>
          <div className="mx-5 mb-5 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
            <p className="text-[10px] font-black uppercase tracking-wider text-violet-600">{copy.smallExample}</p>
            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-300">{example.text}</p>
            {example.question && <p className="mt-4 border-t border-slate-100 pt-4 text-sm font-black text-slate-900 dark:border-slate-800 dark:text-white">{example.question}</p>}
            {example.options && <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{example.options.map((option, index) => {
              const isCorrect = selectedAnswer !== null && index === example.answer;
              const isWrong = selectedAnswer === index && index !== example.answer;
              return <button key={option} onClick={() => setSelectedAnswer(index)} className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold ${isCorrect ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300" : isWrong ? "border-red-400 bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300" : "border-slate-200 text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}`}><b className="mr-2 text-violet-600">{String.fromCharCode(65 + index)}.</b>{option}</button>;
            })}</div>}
            {selectedAnswer !== null && <div className={`mt-4 rounded-xl p-4 text-sm leading-6 ${selectedAnswer === example.answer ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300"}`}><b>{selectedAnswer === example.answer ? copy.correct : copy.incorrect}</b> {example.explanation}</div>}
            {example.sample && <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10"><p className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300">{copy.model}</p><p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700 dark:text-slate-300">{example.sample}</p></div>}
          </div>
        </div>
        <div className="mx-5 mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold leading-6 text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">{copy.tip}: {tipTranslations[active][isUzbek ? 0 : 1]}</div>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]"><ScoreCalculator lang={lang} /><section className="rounded-2xl border border-slate-200 bg-white p-5 card-shadow dark:border-slate-800 dark:bg-slate-900"><p className="text-xs font-black uppercase tracking-wider text-slate-400">{copy.weekPlan}</p><h3 className="mt-1 font-black text-slate-900 dark:text-white">{copy.weekTitle}</h3><div className="mt-4 space-y-2">{copy.days.map((day, index) => <div key={day} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-xs dark:bg-slate-800"><b className="text-slate-700 dark:text-slate-200">{day}</b><span className="text-slate-400">{copy.tasks[index]}</span></div>)}</div></section></div>
    </main>
  );
}
