export const quizSchema = {
  title: "English Vocabulary and Grammar Quiz",
  description: "CEFR darajasi bo‘yicha bosqichma-bosqich test",
  pointsPerQuestion: 1,
  totalQuestions: 50,
  levels: [
    { id: "A1", name: "Beginner", unlocked: true, questions: [
      { id: 1, type: "vocabulary", question: "Choose the correct word: I ___ a student.", options: ["is", "am", "are", "be"], answer: 1, explanation: "I with the verb 'to be' uses 'am': I am a student." },
      { id: 2, type: "grammar", question: "There ___ a new library near my house.", options: ["is", "are", "has", "have"], answer: 0, explanation: "Use 'is' with a singular noun." },
      { id: 3, type: "vocabulary", question: "Which word means 'a place where you sleep in a house?", options: ["Kitchen", "Bedroom", "Garden", "Office"], answer: 1, explanation: "A bedroom is the room used for sleeping." },
      { id: 4, type: "grammar", question: "She ___ tea every morning.", options: ["drink", "drinks", "drinking", "drank"], answer: 1, explanation: "Add -s to the verb for the third-person singular." },
      { id: 5, type: "mixed", question: "This is ___ apple.", options: ["a", "an", "the", "no article"], answer: 1, explanation: "Use 'an' before a word beginning with a vowel sound." }
    ]},
    { id: "A2", name: "Elementary", unlocked: false, questions: [
      { id: 6, type: "grammar", question: "We ___ to London last summer.", options: ["go", "went", "have gone", "going"], answer: 1, explanation: "'Went' is the past simple form of 'go'." },
      { id: 7, type: "vocabulary", question: "The opposite of 'expensive' is ___.", options: ["cheap", "small", "large", "heavy"], answer: 0, explanation: "Cheap means low in price." },
      { id: 8, type: "grammar", question: "I have lived here ___ 2020.", options: ["for", "since", "at", "during"], answer: 1, explanation: "Use 'since' with a specific starting point." },
      { id: 9, type: "mixed", question: "Could you tell me ___ the station is?", options: ["what", "where", "when", "who"], answer: 1, explanation: "Where asks about a place." },
      { id: 10, type: "vocabulary", question: "A person who flies a plane is a ___.", options: ["driver", "pilot", "pilotess", "engineer"], answer: 1, explanation: "A pilot flies an aircraft." }
    ]},
    { id: "B1", name: "Intermediate", unlocked: false, questions: [
      { id: 11, type: "grammar", question: "If I ___ more time, I would learn another language.", options: ["have", "had", "will have", "having"], answer: 1, explanation: "This is a second conditional: if + past simple." },
      { id: 12, type: "vocabulary", question: "Which word means 'able to recover quickly from difficulties'?", options: ["resilient", "fragile", "ancient", "temporary"], answer: 0, explanation: "Resilient describes the ability to recover quickly." },
      { id: 13, type: "mixed", question: "She suggested ___ a movie.", options: ["watch", "to watch", "watching", "watched"], answer: 2, explanation: "Suggest is followed by a gerund." },
      { id: 14, type: "grammar", question: "By the end of next year, I ___ English for three years.", options: ["study", "studied", "will have studied", "will study"], answer: 2, explanation: "Use future perfect for an action completed by a future time." },
      { id: 15, type: "vocabulary", question: "A strong reason for doing something is a ___.", options: ["motive", "machine", "mistake", "message"], answer: 0, explanation: "A motive is a reason for an action." }
    ]},
    { id: "B2", name: "Upper-Intermediate", unlocked: false, questions: [
      { id: 16, type: "grammar", question: "Rarely ___ such a beautiful sunset.", options: ["I have seen", "have I seen", "I saw", "did I saw"], answer: 1, explanation: "Negative or restrictive adverbs trigger inversion." },
      { id: 17, type: "vocabulary", question: "Which verb means 'to make a process or system more effective'?", options: ["optimize", "oppose", "occupy", "operate"], answer: 0, explanation: "Optimize means to make the best or most effective use." },
      { id: 18, type: "mixed", question: "The project ___ finished by Friday if we keep working.", options: ["will", "is", "will have", "has"], answer: 2, explanation: "Future perfect is used for completion before a future deadline." },
      { id: 19, type: "grammar", question: "I wish I ___ the answer.", options: ["know", "knew", "have known", "knowing"], answer: 1, explanation: "Wish about a present state uses past simple." },
      { id: 20, type: "vocabulary", question: "An unexpected obstacle is a ___.", options: ["facility", "setback", "benefit", "solution"], answer: 1, explanation: "A setback is a problem that delays progress." }
    ]},
    { id: "C1", name: "Advanced", unlocked: false, questions: [
      { id: 21, type: "grammar", question: "Had we known about the delay, we ___ earlier.", options: ["leave", "would leave", "would have left", "had left"], answer: 2, explanation: "This is third conditional with inversion." },
      { id: 22, type: "vocabulary", question: "Which adjective means 'exaggerating or overemphasizing something'?", options: ["hyperbolic", "hypothetical", "hygienic", "historical"], answer: 0, explanation: "Hyperbolic language deliberately exaggerates." },
      { id: 23, type: "mixed", question: "The proposal is not only ambitious but ___ realistic.", options: ["too", "also", "as", "than"], answer: 1, explanation: "Use 'not only ... but also' as a correlative pair." },
      { id: 24, type: "grammar", question: "No sooner ___ the meeting begin than it was interrupted.", options: ["did", "had", "was", "it"], answer: 1, explanation: "No sooner is followed by inversion with 'had'." },
      { id: 25, type: "vocabulary", question: "To examine something carefully and critically is to ___.", options: ["scrutinize", "simulate", "suppress", "subscribe"], answer: 0, explanation: "Scrutinize means to inspect closely." }
    ]}
  ]
};
