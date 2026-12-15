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
  points?: number;
  topic?: string;
  difficulty?: string;
};

export type LearningModule = {
  id: ModuleId;
  title: string;
  shortTitle: string;
  description: string;
  colorClass: string;
  softColorClass: string;
  source?: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
  badge: { name: string; description: string };
};

export const MODULES: LearningModule[] = [
  {
    id: "fundamentals",
    title: "AI Fundamentals",
    shortTitle: "Fundamentals",
    description: "Explore how AI learns, understands language, and helps solve real-world problems.",
    colorClass: "text-module-fundamentals",
    softColorClass: "bg-module-fundamentals-soft",
    source: "Adapted from Microsoft’s Imagine Cup Junior student guide, Fundamentals of Artificial Intelligence, Module 1, pp. 7–27 and 29–30, and the University of Utah Center for Teaching Excellence’s Student Guide to AI Generative Tools (Fall 2024), Terminology and Concerns in Generative AI. Explanations have been updated for grades 9–12.",
    badge: { name: "AI Explorer", description: "Complete AI Fundamentals" },
    lessons: [
      {
        id: "what-is-ai",
        title: "What AI is",
        summary: "Understand AI, why people use it, and how it differs from simple automation.",
        minutes: 4,
        sections: [
          {
            heading: "A helpful definition",
            body: "Artificial intelligence (AI) is technology that performs tasks which usually need human thinking, such as recognizing patterns, understanding language, or making predictions. AI does not have human understanding or feelings; it produces outputs based on its training and instructions.",
          },
          {
            heading: "AI is already around you",
            body: "Music recommendations, spam filters, maps that predict traffic, and photo search all use forms of AI. A voice assistant can combine speech recognition with language processing to respond to a request. Not every automatic action is AI: a timer that switches a light on at 7 p.m. simply follows a fixed rule.",
          },
          {
            heading: "Why use AI?",
            body: "AI can help people spot patterns in large amounts of information, make predictions, and handle repetitive tasks. For example, a farmer might use crop photos to spot signs of disease earlier. Start with a real problem, then ask whether AI adds value compared with a simpler solution. People still need to set the goal and check the results.",
          },
        ],
        keyPoint: "AI is a set of tools for finding patterns and generating outputs—not a human mind.",
      },
      {
        id: "how-ai-works",
        title: "How AI works at a basic level",
        summary: "Follow the path from collecting good data to training and testing a model.",
        minutes: 5,
        sections: [
          {
            heading: "Data, training, and prediction",
            body: "An AI model learns from examples called training data. During training, it adjusts internal settings to reduce mistakes. After training, it uses what it learned to make a prediction or generate a response to new input.",
          },
          {
            heading: "A simple example",
            body: "To build a spam filter, developers might use many emails labeled “spam” or “not spam.” The model learns patterns associated with each label. Developers then test it on emails it did not see during training. When a new email arrives, it estimates which label fits best. It can still be wrong, so human review matters.",
          },
          {
            heading: "Choose data carefully",
            body: "A dataset is a collection of related examples, such as weather measurements, survey responses, or labeled images. Data can come from sensors, observations, or existing records. Public datasets are available to others; private datasets have restricted access. Before using one, check who collected it, its purpose, missing values, how current it is, and whether it represents the people or situations involved. Publicly available does not mean free of privacy concerns or license restrictions.",
          },
        ],
        keyPoint: "Models learn statistical patterns from examples, then apply those patterns to new inputs.",
      },
      {
        id: "machine-learning-generative-ai",
        title: "Machine learning and generative AI",
        summary: "Connect machine learning, deep learning, and generative AI with the tools behind them.",
        minutes: 5,
        sections: [
          {
            heading: "Machine learning",
            body: "Machine learning is a way of building AI by learning patterns from data instead of writing a rule for every situation. A model might learn to estimate a house price or identify whether a photo contains a cat. Deep learning is a type of machine learning that uses neural networks with many layers to learn complex patterns. These networks are mathematical systems, not human brains.",
          },
          {
            heading: "Generative AI",
            body: "Generative AI creates new content such as text, images, audio, and video. A large language model (LLM) is trained on large amounts of text to recognize language patterns and generate responses to prompts. A prompt is the input or instruction you give a model. An LLM generates text by predicting successive pieces of text; it is not a database of verified facts. A convincing response can still contain mistakes.",
          },
          {
            heading: "Multimodal AI",
            body: "A modality is a type of information, such as text, an image, or audio. Multimodal AI works with more than one type. For example, you might give it a photo of a plant and a written question, then receive a text description. Different tools support different inputs and outputs. Understanding an image or producing fluent text does not guarantee accuracy or human-like understanding.",
          },
          {
            heading: "Cloud services, APIs, and programming",
            body: "Cloud computing uses remote computers reached over a network to store data and run software. Some AI models run in the cloud; others run on your device. An API (application programming interface) lets one program request a service from another, such as sending an image to an image-recognition service. Developers often use Python for AI projects and R for statistics and data analysis. You do not need to learn programming to understand these ideas. Cloud storage by itself is not AI, and private data should only be shared with permission and suitable safeguards.",
          },
        ],
        keyPoint: "Generative AI creates content, but a confident result is not automatically a correct one.",
      },
      {
        id: "real-world-ai",
        title: "Common real-world examples",
        summary: "Recognize language, speech, and vision systems—and their real-world uses.",
        minutes: 5,
        sections: [
          {
            heading: "Language, speech, and vision",
            body: "Natural language processing (NLP) helps computers work with human language, for example through translation or identifying the purpose of a message. Natural language generation (NLG) produces text, such as a written summary of weather data. Speech recognition turns spoken words into text; speech synthesis turns text into spoken audio. Computer vision analyzes images or video. A virtual agent, such as a support chatbot, can combine several of these abilities to hold a conversation.",
          },
          {
            heading: "AI across industries",
            body: "In healthcare, AI can help clinicians examine scans or identify risk patterns, but qualified professionals must evaluate the results. In agriculture, it can analyze crop images or weather data to support planting decisions. In retail, it can predict demand so stores plan stock. At school or work, it can support captions, translation, and drafting. Each example starts with data, a specific task, and a person responsible for checking the outcome.",
          },
          {
            heading: "Useful is not perfect",
            body: "A translation can miss tone, speech recognition can struggle with background noise or accents, and an image classifier can fail on unfamiliar photos. Generalization means working well on new examples: a crop model trained on clear daylight photos may struggle with blurry night photos. Predictions can also reflect biased or incomplete data. Think of an AI tool you use: what input does it receive, what output does it produce, and what could go wrong? Ask who checks its impact before relying on it.",
          },
        ],
        keyPoint: "Good AI use combines a suitable tool with human judgment and responsibility.",
      },
    ],
    quiz: [
      {
        question: "Which statement correctly describes a large language model (LLM)?",
        options: [
          "A model trained on language patterns that generates text in response to prompts",
          "A database that guarantees every answer is verified",
          "A digital person with human feelings",
          "Any app that stores files online",
        ],
        correctIndex: 0,
        explanation: "An LLM learns patterns from text and generates responses. It can produce convincing errors and is not a verified fact database.",
      },
      {
        question: "Before training an AI model with a public dataset, what should you check?",
        options: ["Only whether the file is large", "Its source, quality, permissions, and how well it fits the task", "Whether it guarantees perfect predictions", "Nothing, because public data is always safe to use"],
        correctIndex: 1,
        explanation: "Models learn patterns from examples. Poor-quality or unrepresentative data can lead to poor results, and public availability does not remove privacy or license restrictions.",
      },
      {
        question: "Which example uses natural language generation (NLG)?",
        options: ["Converting spoken words into text", "Identifying a plant in a photo", "Producing a written weather summary from data", "Storing a file in the cloud"],
        correctIndex: 2,
        explanation: "NLG produces text. Speech recognition turns speech into text, computer vision analyzes images, and cloud storage stores data rather than generating language.",
      },
      {
        question: "A farming app uses an API to request a crop-image analysis. Which statement is correct?",
        options: ["The API makes every prediction correct", "Cloud storage alone diagnoses crop disease", "The app no longer needs human review", "The API connects programs, but a person should still check the AI result"],
        correctIndex: 3,
        explanation: "An API lets programs request services from each other. Image analysis can support a farming decision, but unfamiliar images, incomplete data, or bias can cause mistakes.",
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
    source: "Adapted from the University of Utah Center for Teaching Excellence’s Student Guide to AI Generative Tools (Fall 2024) and Adobe Acrobat’s The Quick-start Guide to Writing Powerful Prompts, pp. 2–7. Examples are adapted for grades 9–12; business productivity figures, tool-specific security claims, and university access offers are not generalized to other tools.",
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
            body: "Use role/context + task/action + constraints/guidance + outcome/focus. For example: “Act as a study coach for a grade 10 student. Create five practice questions about the causes of World War I. Use plain language and include one hint per question. Put the answer key at the end so I can test myself.” A role helps set the style; it does not make the model a qualified expert.",
          },
          {
            heading: "Improve the first answer",
            body: "Break a large task into smaller requests: first suggest an outline, then review one section. Add relevant context, ask for alternative approaches, and refine the prompt after reviewing the output. Try “Give two different explanations and compare their strengths.” Do not share private information or assume that a polished answer is accurate.",
          },
          {
            heading: "Task, context, expectations, and format",
            body: "Adobe’s document-prompting guide offers another useful checklist: task (what to do), context (which material to use), expectations (what the answer should focus on), and format (how to present it). Try “Summarize the attached biology chapter for a grade 10 revision session. Focus on how photosynthesis and respiration differ. Use five bullet points and keep the total under 150 words.” Use clear language and avoid conflicting instructions, such as asking for both a one-sentence answer and a detailed essay.",
          },
          {
            heading: "Ask for a critique, then check it",
            body: "Meta-prompting means asking AI to review or improve a prompt or its own output. Try “What parts of this explanation are unclear? Suggest a clearer version and flag claims I should verify.” This can reveal useful revisions, but the model’s critique can also be wrong. Check important claims independently rather than treating self-review as proof.",
          },
        ],
        keyPoint: "Give context, a task, constraints, and a desired outcome; then refine and independently check the response.",
      },
      {
        id: "brainstorming-studying",
        title: "Using AI for brainstorming and studying",
        summary: "Make AI a study partner without letting it do the learning for you.",
        minutes: 4,
        sections: [
          {
            heading: "Generate options, then choose",
            body: "AI can suggest project angles, story ideas, essay questions, outlines, or mnemonic devices. Ask for several options rather than one final answer. You can also request questions a skeptical reader might ask about your argument. Choose what fits your assignment and develop it with your own reasoning and voice.",
          },
          {
            heading: "Study actively",
            body: "Ask for a quiz, explain your answer aloud, or request a hint before seeing the solution. AI can help turn approved notes into a study guide, plan revision around deadlines, or suggest extra practice on a weak topic. Compare any summary with your original notes so missing details and errors do not become study habits. AI supports your learning; it does not replace your teacher or your own effort.",
          },
          {
            heading: "Summarize, compare, and organize documents",
            body: "With permission to use your materials, ask a document-aware tool to summarize a chapter, compare two readings, or extract action items from project notes. Name the documents and the comparison criteria. For example: “Compare Reading A and Reading B on renewable energy. Create a table with columns for each author’s main claim, supporting evidence, and limitations. Include page references where available.” Use the table to guide your own reading, not replace it.",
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
          {
            heading: "Choose the right kind of tool",
            body: "Different tools support writing and editing, code suggestions, image and audio creation, presentations, translation, research, or note organization. Match the tool to the task instead of expecting one chatbot to do everything. For a presentation, you might request an outline and then build the slides yourself; for translation, check meaning and tone. Use school-approved tools, check age requirements and current access terms with a teacher or guardian, and protect any material you upload.",
          },
          {
            heading: "Ask, analyze, edit, create, and brainstorm",
            body: "Choose a clear action for each request. Ask: “What deadline is listed in this project brief?” Analyze: “Compare the evidence in these two articles.” Edit: “Suggest clearer wording for my introduction without changing its meaning.” Create: “Turn these approved notes into a presentation outline.” Brainstorm: “Suggest five questions our group should investigate next.” Specify the audience, tone, length, and output format when they matter, then review the result yourself.",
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
          {
            heading: "Research and citations need evidence",
            body: "AI can suggest search terms, organize questions, or help format a citation for a real source you provide. In a document-aware tool, ask for page or section references and open them to check that each claim, quotation, date, or statistic matches the source. Ask the tool to say when information is missing rather than guess. A reference can still point to the wrong passage, so check it yourself. A plausible citation, an AI self-check, or a tool’s plagiarism claim is not proof of accuracy or proper attribution.",
          },
        ],
        keyPoint: "Verify important claims with reliable sources you can open and read yourself.",
      },
    ],
    quiz: [
      {
        question: "Which document prompt best specifies task, context, expectations, and format?",
        options: [
          "Do my project",
          "Tell me stuff about science",
          "Summarize the attached biology chapter for grade 10 revision; focus on photosynthesis and use five bullet points under 150 words",
          "You are the best AI, so give me something good",
        ],
        correctIndex: 2,
        explanation: "The task is summarizing, the context is the attached chapter and grade 10 revision, the focus is photosynthesis, and the format is five bullet points under 150 words.",
      },
      {
        question: "Which study habit uses AI most actively?",
        options: ["Copying a full summary", "Asking for practice questions and explaining your answers", "Submitting an AI essay", "Avoiding all feedback"],
        correctIndex: 1,
        explanation: "Practice questions and explanations require retrieval and reasoning, which support learning.",
      },
      {
        question: "AI critiques its own answer and says every fact is correct. What should you do?",
        options: ["Treat that as proof", "Skip checking the sources", "Use the critique as feedback and independently verify important claims", "Assume a longer critique is more accurate"],
        correctIndex: 2,
        explanation: "Meta-prompting can help improve a response, but the model’s self-review can also contain mistakes. Independent source checking is still necessary.",
      },
      {
        question: "A document assistant gives a page reference for a fact in its summary. What should you do?",
        options: ["Trust it because page references guarantee accuracy", "Open the referenced page and check that it supports the fact", "Ask the same tool to agree with itself", "Use it only if the summary is long"],
        correctIndex: 1,
        explanation: "Attributions help you find evidence, but can be incorrect or mismatched. Check the original passage rather than trusting the reference alone.",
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
    source: "Adapted from the University of Utah Center for Teaching Excellence’s Student Guide to AI Generative Tools (Fall 2024) and IBM’s Everyday Ethics for Artificial Intelligence: Five Practices of Everyday Ethics, Consider Outcomes, Align with Norms and Values, Minimize Bias and Improve Inclusivity, Ensure Explainability, and Protect User Data. Examples are adapted for students and do not replace school rules or legal guidance.",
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
            body: "Look for different outcomes across groups, question high-impact automated decisions, and include affected people in review. A person should be able to challenge decisions that affect them. Some models are hard to interpret: we cannot easily explain exactly why they produced a result. That makes testing, documenting limitations, and responsible human review especially important.",
          },
          {
            heading: "Include different voices",
            body: "IBM’s guide recommends diverse teams, representative data, and ongoing feedback from people affected by AI. For a school project, ask whether a voice-based tool works across accents and whether students with disabilities have another way to use it. Do not assume your own experience represents everyone. Watch for confirmation bias: noticing only examples that support what you already believe. Investigate complaints and retest after changes rather than declaring the tool fair once and moving on.",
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
            body: "Read the privacy settings, data-retention terms, and school rules. A tool may store or reuse uploaded information depending on its policies and settings; do not assume a chat is confidential. Use approved accounts, share only what the task needs, and remove identifying details when possible. Consent alone does not override school rules or make a tool safe for sensitive data.",
          },
          {
            heading: "Keep people in control of their data",
            body: "People should know what data a tool collects, why it needs it, who can access it, and how it may be shared. Look for clear permission requests and privacy settings that are easy to find and change. Collect the minimum needed and provide a way to decline unnecessary sharing. Protect not just raw data but also sensitive insights inferred from it, such as someone’s habits. In a class project, explain your data choices before collecting information and ask a teacher to help with secure handling.",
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
            body: "Verify claims before sharing them, especially breaking news or shocking images. Look for original reporting, credible evidence, dates, and corrections. Label AI-generated media clearly when there is a risk of confusion. Never use synthetic content to impersonate someone, mislead an audience, or spread an unsupported accusation. You remain responsible for what you publish, even if AI created it.",
          },
          {
            heading: "Transparency and explainability",
            body: "Transparency means making it clear that AI is involved, what it is for, and what its limitations are. Explainability means helping people understand why a particular result or recommendation was produced. For example, a study-resource recommender should identify itself as AI and explain which topics influenced a suggestion. For important decisions, people need a way to ask questions and seek human review. A chatbot’s fluent explanation is not proof that it accurately describes the model’s internal process.",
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
            body: "Follow license terms, avoid imitating a living artist for a misleading purpose, and do not claim someone else’s work as entirely your own. Do not upload protected material unless you have permission for that use. Review outputs for borrowed text or recognizable work and credit real sources as required. Editing AI output or naming the tool does not automatically resolve copyright or plagiarism concerns; ask your teacher when unsure.",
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
            body: "AI policies can differ between teachers, subjects, and even assignments in the same class. Read the assignment and school policy before using a tool; if AI is not mentioned, ask rather than assuming permission. Brainstorming may be allowed while drafting is not. Acknowledging AI use does not make a prohibited use acceptable.",
          },
          {
            heading: "Be transparent",
            body: "Keep your drafts, relevant prompts, and verified sources. Explain which tool helped and how you used it, following your teacher’s acknowledgment or citation requirements. Ask for clarification if needed. The final work should reflect your own ideas and voice, and you should be able to explain it without relying on AI.",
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
            body: "Before: confirm permission for this assignment, understand the limits, and protect private data. During: keep your own ideas and voice, check claims against real sources, look for bias, and document AI assistance. After: review the final work, include required acknowledgments, and make sure you can explain your findings and show the evidence behind them without AI.",
          },
          {
            heading: "Keep people in the loop",
            body: "For serious decisions about health, safety, money, or someone’s opportunities, involve qualified people. AI should support human judgment, not remove a person’s ability to question a decision. Agree who reviews the output, handles errors, and takes responsibility. Saying “the AI decided” is not an excuse for harm or for submitting work you do not understand.",
          },
          {
            heading: "Five everyday ethics practices",
            body: "IBM’s framework asks teams to consider outcomes, respect different norms and values, minimize bias and improve inclusion, ensure explainability, and protect user data. Apply it before an AI project begins, not just at the end. Ask who benefits, who could be harmed, and whether a simpler non-AI option would work. A recommendation system may be convenient but narrow the viewpoints people see. Discuss trade-offs with the affected community rather than assuming one set of values fits everyone.",
          },
          {
            heading: "Try it: a school study assistant",
            body: "Imagine your group is designing a study assistant. Plan access for students with different needs, clearly label AI suggestions, avoid collecting unnecessary personal details, and provide a teacher-reviewed alternative when advice is disputed. Keep a short record of your choices, known limitations, and who handles problems. Gather feedback and check again after changes. Trustworthy AI needs fairness, explainability, transparency, privacy, and robustness—working reliably under different conditions—not just a high test score.",
          },
        ],
        keyPoint: "Responsible AI use means purposeful choices, human judgment, and accountability.",
      },
    ],
    quiz: [
      {
        question: "A school voice assistant struggles with some students’ accents. What is the fairest next step?",
        options: ["Tell those students to change their accents", "Gather feedback from affected students, improve representative testing, and offer another way to use it", "Ignore the problem because most users are satisfied", "Declare the tool fair after testing it only on its creators"],
        correctIndex: 1,
        explanation: "Inclusive design involves affected people, tests different needs, and revisits failures. Good average performance can still hide unfair outcomes.",
      },
      {
        question: "Which design best keeps students in control of their data?",
        options: ["Collect all personal details in case they are useful later", "Hide sharing settings to keep the screen simple", "Explain what is collected, request permission, and allow unnecessary sharing to be declined", "Assume using the app means agreeing to every future use"],
        correctIndex: 2,
        explanation: "Data control requires clear information, meaningful choices, and minimal collection. Privacy settings should be easy to find and adjust.",
      },
      {
        question: "Which statement distinguishes transparency from explainability?",
        options: ["Both mean hiding AI so users cannot tell it is involved", "Transparency tells people AI is involved and its purpose; explainability helps them understand a particular result", "Transparency guarantees every result is correct", "Explainability means accepting any chatbot explanation without checking"],
        correctIndex: 1,
        explanation: "Transparency describes the system and its use; explainability helps people understand a result. Neither removes the need for evidence or human review.",
      },
      {
        question: "Your teacher allows AI brainstorming but not drafting. Which action supports academic integrity?",
        options: ["Submit an AI-written draft with an acknowledgment", "Assume a different class’s AI policy applies", "Hide the prompts after generating the essay", "Use AI for ideas, write the draft yourself, and acknowledge help as required"],
        correctIndex: 3,
        explanation: "Follow the rules for this specific assignment and be transparent. An acknowledgment does not give permission to use AI for a prohibited task.",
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

export type PracticeCategory = "prompts" | "scenarios";
export type PracticeDifficulty = "easy" | "medium" | "hard";

/** Concepts new practice challenges rotate through; each one is taught in the lessons above. */
export const PRACTICE_TOPICS: Record<PracticeCategory, string[]> = {
  prompts: [
    "task",
    "context",
    "expectations",
    "format",
    "specificity",
    "verification",
    "brainstorming",
    "organization",
    "studying",
    "writing feedback",
    "research",
  ],
  scenarios: [
    "privacy",
    "bias",
    "fairness",
    "transparency",
    "explainability",
    "accountability",
    "verification",
    "attribution",
    "academic integrity",
    "school AI policies",
  ],
};

export type PromptChallenge = {
  id: string;
  title: string;
  description: string;
  minWords: number;
  criteria: PromptCriterion[];
  topic?: string;
  difficulty?: PracticeDifficulty;
};

/** Starter set, used only when a new challenge cannot be generated. */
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
  /** One sentence per option, in option order, on why that choice is or is not responsible. */
  optionFeedback?: string[];
  topic?: string;
  difficulty?: PracticeDifficulty;
};

/** Starter set, used only when a new scenario cannot be generated. */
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
