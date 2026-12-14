export const mockExamData = {
  listening: {
    title: "Listening",
    duration: 45,
    transcript: "Guide: The library is open from 8 in the morning until 8 in the evening. Quiet study rooms can be reserved online. The North Hall is closed for maintenance until next Friday.",
    questions: [
      { id: "L1", part: 1, text: "What time does the library close?", options: ["At 6 pm", "At 7 pm", "At 8 pm"], answer: 2 },
      { id: "L2", part: 1, text: "How can quiet study rooms be reserved?", options: ["In person", "By phone", "Online"], answer: 2 },
      { id: "L3", part: 2, text: "The North Hall will reopen next ___.", options: ["Monday", "Friday", "Saturday"], answer: 1 },
      { id: "L4", part: 3, text: "Which speaker supports digital membership?", options: ["Speaker A", "Speaker B", "Speaker C"], answer: 0 },
      { id: "L5", part: 4, text: "The replacement card costs ___.", options: ["free", "five dollars", "ten dollars"], answer: 1 }
    ]
  },
  reading: {
    title: "Reading",
    duration: 60,
    passage: "Urban beekeeping has become increasingly popular as cities search for ways to support biodiversity. Despite limited space, rooftop gardens and community allotments can provide sufficient flowers for bees. However, experts warn that poorly managed hives may compete with native pollinators for resources. Responsible urban beekeepers therefore monitor colony health, select suitable locations and avoid overstocking an area. City councils have started to publish local guidelines, though they vary considerably between regions.",
    questions: [
      { id: "R1", type: "mcq", text: "Why has urban beekeeping become popular?", options: ["To decorate rooftops", "To support biodiversity", "To replace native insects"], answer: 1 },
      { id: "R2", type: "true-false", text: "All city councils follow the same guidelines.", options: ["True", "False", "Not Given"], answer: 1 },
      { id: "R3", type: "gap", text: "Responsible beekeepers avoid overstocking an ___.", options: ["office", "area", "country"], answer: 1 },
      { id: "R4", type: "heading", text: "Which heading best matches the final sentence?", options: ["Different local rules", "Bee anatomy", "The history of honey"], answer: 0 }
    ]
  },
  writing: {
    title: "Writing",
    duration: 60,
    tasks: [
      { id: "W1", title: "Informal email", target: "50", prompt: "Write an email to a friend recommending a place you recently visited. Mention what you did and why you enjoyed it.", model: "Hi Sam,\n\nI recently visited the new science museum and I think you would love it. We tried the interactive experiments and watched an excellent planetarium show. The café was also friendly and affordable. Come with me next weekend!\n\nBest, Alex" },
      { id: "W2", title: "Formal letter", target: "120–150", prompt: "Write a formal letter to a local council about improving bicycle safety near your school or workplace.", model: "Dear Sir or Madam,\n\nI am writing to draw attention to the growing risks faced by cyclists near the central library. The absence of clearly marked cycle lanes forces cyclists to share a busy carriageway with vehicles.\n\nI would suggest installing dedicated lanes and additional warning signs for drivers. A short consultation with local residents could also identify the most dangerous junctions.\n\nI hope these concerns will be considered and that practical improvements can be introduced.\n\nYours faithfully,\nAlex" },
      { id: "W3", title: "Opinion essay", target: "180–200", prompt: "Some people believe artificial intelligence will mainly reduce jobs. Others think it will create more opportunities. Discuss both views and give your opinion.", model: "Artificial intelligence has rapidly altered discussions about the future of work. Although concerns about job displacement are understandable, the technology may also generate new industries and improve existing roles.\n\nAutomation can remove repetitive tasks, especially in manufacturing and administration. This may lead to redundancy, particularly where workers lack access to retraining. Consequently, governments and employers have a responsibility to fund education and encourage lifelong learning.\n\nOn the other hand, AI systems require developers, analysts, technicians and specialists in ethics and regulation. It may also allow professionals to focus on complex, creative and interpersonal work. In my view, the overall impact depends on how responsibly the transition is managed.\n\nTo conclude, society should prepare for disruption while ensuring that the benefits of technology are shared more widely." }
    ]
  },
  speaking: {
    title: "Speaking",
    duration: 15,
    cards: [
      { id: "S1", part: "Part 1", prompt: "What kind of films do you enjoy?", sample: "I usually prefer thought-provoking dramas because they stay with me after the credits. I also enjoy comedies if they are written intelligently." },
      { id: "S2", part: "Part 1.2", prompt: "Describe and compare these two pictures: a crowded city bus and a quiet countryside road.", sample: "The city scene is energetic and practical, whereas the countryside road suggests freedom and tranquility. Although they differ in pace and atmosphere, both represent different ways people connect with their surroundings." },
      { id: "S3", part: "Part 2", prompt: "Your community wants to reduce plastic waste. Discuss the problem and propose a practical solution.", sample: "One solution would be a deposit system for bottles, combined with accessible public recycling points. This would create a financial incentive and remove practical barriers." },
      { id: "S4", part: "Part 3", prompt: "Do the benefits of reducing personal transport outweigh the disadvantages?", sample: "There are clear environmental advantages, but policies must remain accessible. Public transport should be reliable and affordable before restrictions are introduced." }
    ]
  }
};
