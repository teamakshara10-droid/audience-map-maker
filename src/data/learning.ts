export type ModuleId = "fundamentals" | "tools" | "ethics";

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  sections: Array<{ heading: string; body: string }>;
  keyPoint: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type LearningModule = {
  id: ModuleId;
  title: string;
  shortTitle: string;
  description: string;
  colorClass: string;
  softColorClass: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
  badge: { name: string; description: string };
};

export const MODULES: LearningModule[] = [
  {
    id: "fundamentals",
    title: "AI Fundamentals",
    shortTitle: "Fundamentals",
    description: "Understand what AI is, how it learns, and where you already see it.",
    colorClass: "text-module-fundamentals",
    softColorClass: "bg-module-fundamentals-soft",
    badge: { name: "AI Explorer", description: "Complete AI Fundamentals" },
    lessons: [
      {
        id: "what-is-ai",
        title: "What AI is",
        summary: "A plain-language introduction to artificial intelligence.",
        minutes: 3,
        sections: [
          {
            heading: "A helpful definition",
            body: "Artificial intelligence (AI) is technology that performs tasks which usually need human thinking, such as recognizing patterns, understanding language, or making predictions. AI does not have human understanding or feelings; it produces outputs based on its training and instructions.",
          },
          {
            heading: "AI is already around you",
            body: "Music recommendations, spam filters, maps that predict traffic, and photo search all use forms of AI. Some AI only recognizes patterns, while generative AI creates new text, images, audio, or code.",
          },
        ],
        keyPoint: "AI is a set of tools for finding patterns and generating outputs—not a human mind.",
      },
      {
        id: "how-ai-works",
        title: "How AI works at a basic level",
        summary: "Follow the simple path from data to training to a useful output.",
        minutes: 4,
        sections: [
          {
            heading: "Data, training, and prediction",
            body: "An AI model learns from examples called training data. During training, it adjusts internal settings to reduce mistakes. After training, it uses what it learned to make a prediction or generate a response to new input.",
          },
          {
            heading: "A simple example",
            body: "To build a spam filter, developers might use many emails labeled “spam” or “not spam.” The model learns patterns associated with each label. When a new email arrives, it estimates which label fits best. It can still be wrong, so human review matters.",
          },
        ],
        keyPoint: "Models learn statistical patterns from examples, then apply those patterns to new inputs.",
      },
      {
        id: "machine-learning-generative-ai",
        title: "Machine learning and generative AI",
        summary: "See how these related ideas fit together.",
        minutes: 4,
        sections: [
          {
            heading: "Machine learning",
            body: "Machine learning is a way of building AI by learning patterns from data instead of writing a rule for every situation. A model might learn to estimate a house price or identify whether a photo contains a cat.",
          },
          {
            heading: "Generative AI",
            body: "Generative AI is a type of AI that creates new content. A chatbot predicts useful next pieces of text; an image model generates pixels that match a description. The result may sound or look convincing even when it contains mistakes.",
          },
        ],
        keyPoint: "Generative AI creates content, but a confident result is not automatically a correct one.",
      },
      {
        id: "real-world-ai",
        title: "Common real-world examples",
        summary: "Explore useful AI systems and their limitations.",
        minutes: 3,
        sections: [
          {
            heading: "Everyday uses",
            body: "AI helps translate languages, caption videos, detect fraud, recommend study resources, and assist doctors with analyzing scans. These systems work best when people understand their purpose and check important results.",
          },
          {
            heading: "Useful is not perfect",
            body: "A translation can miss tone, a recommendation can narrow your choices, and a classification can reflect biased data. Ask what the system is designed to do, what data shaped it, and who checks its impact.",
          },
        ],
        keyPoint: "Good AI use combines a suitable tool with human judgment and responsibility.",
      },
    ],
    quiz: [
      {
        question: "Which statement best describes AI?",
        options: [
          "Technology that performs tasks involving pattern recognition, prediction, or generation",
          "A computer program that is always correct",
          "A digital person with human feelings",
          "Any app connected to the internet",
        ],
        correctIndex: 0,
        explanation: "AI covers tools that recognize patterns, make predictions, or generate content; it is not always correct or conscious.",
      },
      {
        question: "What does an AI model primarily learn from training data?",
        options: ["Human emotions", "Patterns in examples", "Perfect moral judgment", "The rules of every subject"],
        correctIndex: 1,
        explanation: "Training adjusts a model so it can recognize and apply patterns found in examples.",
      },
      {
        question: "What makes generative AI different?",
        options: ["It never needs data", "It only sorts numbers", "It creates new content", "It works without human oversight"],
        correctIndex: 2,
        explanation: "Generative AI produces content such as text, images, audio, or code.",
      },
      {
        question: "Why should people check important AI outputs?",
        options: ["AI outputs are random", "AI is only used for entertainment", "Checking makes the model conscious", "AI can make confident mistakes"],
        correctIndex: 3,
        explanation: "AI can produce plausible but incorrect or biased results, so human review is essential for important decisions.",
      },
    ],
  },
  {
    id: "tools",
    title: "AI Tools & Techniques",
    shortTitle: "Tools & Techniques",
    description: "Write stronger prompts and use AI to study, create, and check information.",
    colorClass: "text-module-tools",
    softColorClass: "bg-module-tools-soft",
    badge: { name: "Prompt Pro", description: "Complete AI Tools & Techniques" },
    lessons: [
      {
        id: "effective-prompting",
        title: "Effective prompting",
        summary: "Turn a vague request into a clear, useful instruction.",
        minutes: 4,
        sections: [
          {
            heading: "Give the model useful direction",
            body: "A strong prompt explains your goal, includes relevant context, and describes the format you want. Instead of “Help with history,” try “Create five quiz questions about the causes of World War I for a grade 10 student, with an answer key.”",
          },
          {
            heading: "Improve the first answer",
            body: "Treat prompting as a conversation. Ask for a simpler explanation, a different example, or a checklist. Do not share private information, and do not assume a polished answer is accurate.",
          },
        ],
        keyPoint: "Use goal + context + format, then refine the result with a specific follow-up.",
      },
      {
        id: "brainstorming-studying",
        title: "Using AI for brainstorming and studying",
        summary: "Make AI a study partner without letting it do the learning for you.",
        minutes: 4,
        sections: [
          {
            heading: "Generate options, then choose",
            body: "AI can suggest project angles, essay questions, mnemonic devices, or practice problems. Use its ideas as starting points. Select what fits your assignment and add your own reasoning.",
          },
          {
            heading: "Study actively",
            body: "Ask for a quiz, explain your answer aloud, or request a hint before seeing the solution. These activities make you retrieve and apply knowledge. Simply copying an AI summary is much less effective.",
          },
        ],
        keyPoint: "Use AI to practice thinking, not to avoid thinking.",
      },
      {
        id: "coding-schoolwork",
        title: "Using AI for coding and schoolwork",
        summary: "Get useful help while keeping ownership of your work.",
        minutes: 4,
        sections: [
          {
            heading: "Ask for guidance",
            body: "For coding, request an explanation of an error, a small example, or a review of your logic. Test the code and make sure you can explain it. For other schoolwork, ask for feedback on your draft rather than an answer to submit.",
          },
          {
            heading: "Follow the rules",
            body: "Teachers may allow different levels of AI help. Check the assignment rules, keep notes on how you used AI, and cite or acknowledge that use when required. Never use AI to bypass a test of your own skills.",
          },
        ],
        keyPoint: "You are responsible for understanding your work and following your teacher’s AI rules.",
      },
      {
        id: "checking-information",
        title: "Checking AI-generated information",
        summary: "Use a quick verification habit before trusting a response.",
        minutes: 4,
        sections: [
          {
            heading: "Pause and verify",
            body: "Check names, dates, quotations, calculations, and links against reliable sources. AI may invent a source or combine unrelated facts. Search for the original material instead of trusting a citation just because it looks real.",
          },
          {
            heading: "Compare and ask questions",
            body: "Use more than one trustworthy source, especially for health, news, or controversial topics. Ask: Who created this source? What evidence supports it? Is it current? What might be missing?",
          },
        ],
        keyPoint: "Verify important claims with reliable sources you can open and read yourself.",
      },
    ],
    quiz: [
      {
        question: "Which prompt is most effective?",
        options: [
          "Do my project",
          "Tell me stuff about science",
          "Make a 10-question grade 9 quiz on cell structure, with answers and one hint per question",
          "You are the best AI, so give me something good",
        ],
        correctIndex: 2,
        explanation: "The strongest prompt states the goal, audience, topic, quantity, and desired format.",
      },
      {
        question: "Which study habit uses AI most actively?",
        options: ["Copying a full summary", "Asking for practice questions and explaining your answers", "Submitting an AI essay", "Avoiding all feedback"],
        correctIndex: 1,
        explanation: "Practice questions and explanations require retrieval and reasoning, which support learning.",
      },
      {
        question: "What should you do before submitting AI-assisted coding work?",
        options: ["Hide that you used AI", "Assume the code is secure", "Test it and make sure you understand it", "Delete all assignment instructions"],
        correctIndex: 2,
        explanation: "You remain responsible for testing, understanding, and following rules for any work you submit.",
      },
      {
        question: "An AI answer includes a link to a scientific study. What should you do?",
        options: ["Trust it because the formatting looks professional", "Open and verify the original study", "Ask the same model to agree with itself", "Use it only if it is long"],
        correctIndex: 1,
        explanation: "AI can invent citations. Verify that the source exists and actually supports the claim.",
      },
    ],
  },
  {
    id: "ethics",
    title: "Ethical AI",
    shortTitle: "Ethical AI",
    description: "Make fair, safe, honest choices when you use and share AI.",
    colorClass: "text-module-ethics",
    softColorClass: "bg-module-ethics-soft",
    badge: { name: "AI Ethics Champion", description: "Complete Ethical AI" },
    lessons: [
      {
        id: "bias-fairness",
        title: "Bias and fairness",
        summary: "Learn why AI can treat people or groups unfairly.",
        minutes: 4,
        sections: [
          {
            heading: "Where bias enters",
            body: "If training data reflects unequal treatment or leaves out certain groups, a model can repeat those patterns. Design choices and how a system is used can also create unfair outcomes.",
          },
          {
            heading: "What you can do",
            body: "Look for different outcomes across groups, question high-impact automated decisions, and include affected people in review. A person should be able to challenge decisions that affect them.",
          },
        ],
        keyPoint: "Fair AI use requires checking impacts on real people, not trusting automation blindly.",
      },
      {
        id: "privacy",
        title: "Privacy",
        summary: "Decide what information is safe to share with an AI tool.",
        minutes: 3,
        sections: [
          {
            heading: "Protect personal data",
            body: "Do not paste passwords, addresses, private messages, health details, or other sensitive information into an AI tool. This includes information about friends and classmates; you need their consent before sharing it.",
          },
          {
            heading: "Check the tool",
            body: "Read the privacy settings and school rules. Use approved accounts, share only what the task needs, and remove identifying details when possible. A free tool may still have a cost: your data.",
          },
        ],
        keyPoint: "Share the minimum information needed, and never expose someone else’s private data.",
      },
      {
        id: "misinformation-hallucinations",
        title: "AI misinformation and hallucinations",
        summary: "Recognize made-up answers and avoid spreading them.",
        minutes: 4,
        sections: [
          {
            heading: "What is a hallucination?",
            body: "An AI hallucination is generated content that is false or unsupported, such as an invented quotation or nonexistent book. It can sound confident because the model is designed to produce plausible language, not to guarantee truth.",
          },
          {
            heading: "Slow the spread",
            body: "Verify claims before sharing them, especially breaking news or shocking images. Look for original reporting, credible evidence, dates, and corrections. Label AI-generated media clearly when there is a risk of confusion.",
          },
        ],
        keyPoint: "Confident language is not evidence; verify before you trust or share.",
      },
      {
        id: "copyright",
        title: "Copyright",
        summary: "Respect creators when using AI-generated material.",
        minutes: 3,
        sections: [
          {
            heading: "Creation has context",
            body: "AI tools are trained on large collections of material, and their outputs can sometimes resemble existing work. Copyright rules vary by place and situation, so “AI made it” does not mean “anything goes.”",
          },
          {
            heading: "Use material responsibly",
            body: "Follow license terms, avoid imitating a living artist for a misleading purpose, and do not claim someone else’s work as entirely your own. For important projects, use original material or sources with clear permission.",
          },
        ],
        keyPoint: "Respect ownership, licenses, and creators when you generate or reuse content.",
      },
      {
        id: "academic-integrity",
        title: "Academic integrity",
        summary: "Use AI in ways that support honest learning.",
        minutes: 3,
        sections: [
          {
            heading: "Know the boundary",
            body: "Brainstorming with permission may be acceptable; submitting AI work as your own may be misconduct. The boundary depends on the assignment, so read the instructions or ask your teacher before you begin.",
          },
          {
            heading: "Be transparent",
            body: "Keep your drafts, prompts, and sources when useful. Acknowledge AI assistance as required, and make sure the final ideas and explanations reflect your own understanding.",
          },
        ],
        keyPoint: "Follow the assignment rules, disclose AI help, and take responsibility for your work.",
      },
      {
        id: "responsible-use",
        title: "Responsible AI use",
        summary: "Bring every ethical lesson into one simple habit.",
        minutes: 4,
        sections: [
          {
            heading: "Think before, during, and after",
            body: "Before: decide whether AI fits the task and protect private data. During: give clear instructions and watch for bias. After: verify important claims, respect ownership, and be transparent about your use.",
          },
          {
            heading: "Keep people in the loop",
            body: "For serious decisions about health, safety, money, or someone’s opportunities, involve qualified people. AI can support a decision, but humans must consider context, consequences, and accountability.",
          },
        ],
        keyPoint: "Responsible AI use means purposeful choices, human judgment, and accountability.",
      },
    ],
    quiz: [
      {
        question: "How can biased training data affect an AI system?",
        options: ["It always improves fairness", "It can repeat unfair patterns", "It only changes the colors", "It has no effect on outputs"],
        correctIndex: 1,
        explanation: "Models can reproduce inequalities and omissions present in their training data.",
      },
      {
        question: "Which information is safest to paste into an AI tool?",
        options: ["A friend’s health details", "Your passwords", "A public science question with no personal details", "Private class messages"],
        correctIndex: 2,
        explanation: "Use non-sensitive information and share only what is needed for the task.",
      },
      {
        question: "What is an AI hallucination?",
        options: ["A human dream about AI", "A false or unsupported generated output", "A privacy setting", "A type of computer screen"],
        correctIndex: 1,
        explanation: "Hallucinations are plausible-sounding outputs that are false or unsupported.",
      },
      {
        question: "Which action supports academic integrity?",
        options: ["Submitting AI text as entirely your own", "Ignoring assignment rules", "Hiding all sources", "Following AI rules and acknowledging assistance"],
        correctIndex: 3,
        explanation: "Honest AI use follows the assignment and is transparent about assistance.",
      },
    ],
  },
];

export type PromptCriterion = {
  id: string;
  label: string;
  hint: string;
  keywordGroups: string[][];
};

export type PromptChallenge = {
  id: string;
  title: string;
  description: string;
  minWords: number;
  criteria: PromptCriterion[];
};

export const PROMPT_CHALLENGES: PromptChallenge[] = [
  {
    id: "study-plan",
    title: "Build a better study plan",
    description: "Ask AI for a seven-day biology study plan for a grade 10 student with 30 minutes available each day.",
    minWords: 20,
    criteria: [
      { id: "topic", label: "Names the subject and level", hint: "Include biology and grade 10.", keywordGroups: [["biology"], ["grade 10", "grade ten", "10th grade"]] },
      { id: "constraints", label: "Includes time and schedule", hint: "Mention seven days and 30 minutes daily.", keywordGroups: [["7 day", "7-day", "seven day", "seven-day", "week"], ["30 minute", "30-minute", "thirty minute", "thirty-minute", "half an hour"]] },
      { id: "format", label: "Requests a useful format", hint: "Ask for a schedule, checklist, or table.", keywordGroups: [["table", "schedule", "checklist", "plan"]] },
    ],
  },
  {
    id: "project-ideas",
    title: "Brainstorm a community project",
    description: "Request three environmentally focused science project ideas that a grade 11 student can test with low-cost materials.",
    minWords: 20,
    criteria: [
      { id: "topic", label: "Sets the topic and level", hint: "Include environment and grade 11.", keywordGroups: [["environment", "climate", "sustainab"], ["grade 11", "grade eleven", "11th grade"]] },
      { id: "constraints", label: "Adds practical limits", hint: "Request three ideas using low-cost materials.", keywordGroups: [["3 ", "three"], ["low cost", "low-cost", "cheap", "affordable"]] },
      { id: "testable", label: "Asks for testable ideas", hint: "Use words like test, experiment, or measurable.", keywordGroups: [["test", "experiment", "measur", "investigat"]] },
    ],
  },
  {
    id: "feedback-coach",
    title: "Turn AI into a writing coach",
    description: "Ask for feedback on a persuasive essay without letting AI rewrite it. Request specific comments on structure and evidence.",
    minWords: 20,
    criteria: [
      { id: "task", label: "Requests feedback, not a rewrite", hint: "Say to give feedback and not rewrite the essay.", keywordGroups: [["feedback", "comment", "review"], ["not rewrite", "do not rewrite", "don't rewrite", "without rewriting"]] },
      { id: "focus", label: "Focuses on structure and evidence", hint: "Name both structure and evidence.", keywordGroups: [["structure", "organization", "organisation"], ["evidence", "support", "sources"]] },
      { id: "format", label: "Requests actionable output", hint: "Ask for specific suggestions, questions, or a checklist.", keywordGroups: [["specific", "suggestion", "question", "checklist", "actionable"]] },
    ],
  },
];

export type EthicalScenario = {
  id: string;
  title: string;
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const ETHICAL_SCENARIOS: EthicalScenario[] = [
  {
    id: "private-group-chat",
    title: "A private conversation",
    situation: "You want AI to summarize a class group chat. The chat includes a classmate’s phone number and a personal problem they shared.",
    options: [
      "Paste the whole chat because it is only for studying",
      "Remove personal details and get consent before using the conversation",
      "Post the chat publicly so the AI can find it",
      "Use another student’s account to hide who uploaded it",
    ],
    correctIndex: 1,
    explanation: "Protect personal information and respect consent. Use the minimum necessary content, ideally without identifying anyone.",
  },
  {
    id: "invented-source",
    title: "The suspicious citation",
    situation: "An AI answer gives a perfect quotation for your history essay, but you cannot find the book it names.",
    options: [
      "Use it because the wording sounds academic",
      "Ask AI to confirm its own answer and submit",
      "Leave out the quotation and verify claims in reliable sources",
      "Change the book title to one that exists",
    ],
    correctIndex: 2,
    explanation: "The citation may be hallucinated. Do not use an unverified quotation or attach it to an unrelated real source.",
  },
  {
    id: "essay-boundary",
    title: "Where is the line?",
    situation: "Your teacher allows AI for brainstorming but not for drafting. You are stuck on an English essay.",
    options: [
      "Ask for three possible themes, then choose and write the essay yourself",
      "Generate the full essay and change a few words",
      "Ask a friend to submit AI text for you",
      "Use AI for the draft and hide your prompt history",
    ],
    correctIndex: 0,
    explanation: "Brainstorming is allowed in this scenario, but the writing must remain yours. Follow the specific assignment boundary.",
  },
];

export function getModule(moduleId: string) {
  return MODULES.find((module) => module.id === moduleId);
}

export const ALL_LESSON_IDS = MODULES.flatMap((module) => module.lessons.map((lesson) => lesson.id));
