// Everything about teaching lives here: tracks, lesson takeaways per project, formats, credentials.
// Projects themselves stay in projects.json.

// "Who I've taught", next to the student count (profile.students in lib/data.js)
export const taught = [
  { title: 'Students', desc: 'AI tools, AI automation, and coding in languages like Python and Java. From first steps to building something of their own.' },
  { title: 'Businesses', desc: 'How AI automation can run parts of their internal operations and cut down the manual work their teams do.' },
  { title: 'Companies choosing AI', desc: 'I’ve worked as an AI counsellor for companies, helping them see where AI fits, where it doesn’t, and what to do first.' },
  { title: 'Personal brands', desc: 'Personal branding: what to say, how to show your work, and how AI tools can make it easier to keep going.' },
]

// Featured projects, told as problem and result
export const solved = {
  'a67bb871-153d-4c0d-93cf-356193233e83': ['Recruiters spent hours calling candidates and typing up every call.', 'AI makes the first call and files a summary with a rating, so recruiters go straight to the good candidates.'],
  '1e75e24a-a587-46d2-84dc-1a1d47b9254d': ['Sales teams read every enquiry by hand, and good leads went cold.', 'Each lead is read, scored and explained, with a reply drafted and a follow-up scheduled.'],
  resolveai: ['Support bots gave generic answers or passed everything to a person.', 'AI checks the real policy and order before it answers, and a person approves anything risky.'],
  '99c8903d-8e87-4313-b9bd-f07e7d68f6eb': ['Coding together meant screen sharing, with only one person typing.', 'A whole group writes in the same file live, with chat next to the code.'],
  'gd-admin-dashboard': ['Leads, website edits and pricing all needed a developer or a spreadsheet.', 'The team runs everything from one dashboard, without touching code.'],
}

// "What I teach". `project` = id in projects.json, used as the worked example for the track.
export const tracks = [
  {
    id: 'tools',
    title: 'AI tools for everyday work',
    line: 'The topic I teach most. Pick the right tool, use it well, and get your time back.',
    learn: [
      'What ChatGPT, Claude and Gemini are each good at',
      'Using AI for writing, research, planning and content',
      'Checking an answer before you trust it',
      'What you should never paste into an AI tool',
    ],
    build: 'Your own set of prompts and tools for the work you repeat every week.',
  },
  {
    id: 'automation',
    title: 'AI automation for businesses',
    line: 'Find the manual work inside your operations, then teach your team to automate it.',
    learn: [
      'Finding the tasks that eat your team’s time',
      'Connecting your apps with n8n, and spotting which steps need AI and which only need a rule',
      'Handling errors, so a workflow doesn’t fail quietly',
      'Keeping a person in charge of the risky steps',
    ],
    build: 'A workflow that catches an enquiry, sorts it and drafts the reply.',
    project: '1e75e24a-a587-46d2-84dc-1a1d47b9254d',
  },
  {
    id: 'prompting',
    title: 'Prompting and LLM basics',
    line: 'What a model can and can’t do, and how to ask so you get something usable back.',
    learn: [
      'How LLMs read text: tokens, context and why they make things up',
      'Writing prompts with a role, rules, examples and a clear output',
      'Getting clean, structured data back instead of a wall of text',
      'Choosing between OpenAI, Claude and Gemini for a task',
    ],
    build: 'A scorer that reads a messy message and returns a rating with its reasons.',
  },
  {
    id: 'rag',
    title: 'RAG and chatbots',
    line: 'Give a model the right pages to read, so it answers from facts and not from vibes.',
    learn: [
      'Chunking, embeddings and vector databases in plain English',
      'Searching by meaning and by exact words',
      'Showing sources, and saying “I don’t know” when it should',
      'Moving the same bot from a website to WhatsApp',
    ],
    build: 'A chatbot that answers from your own notes and shows where it looked.',
    project: 'resolveai',
  },
  {
    id: 'agents',
    title: 'AI agents',
    line: 'When the steps change every time, let the AI plan. Then put limits on it.',
    learn: [
      'Agent or workflow? How to tell which one you need',
      'Tools, state and memory with LangGraph',
      'Several agents working in parallel without stepping on each other',
      'Human approval, budgets and MCP connectors',
    ],
    build: 'A small research agent that plans, searches and cites what it found.',
    project: 'resolveai',
  },
  {
    id: 'voice',
    title: 'Voice agents',
    line: 'What happens between “hello” and the reply, and why every second counts.',
    learn: [
      'The loop: speech to text, LLM, text to speech',
      'Asking follow-up questions based on what was said',
      'Keeping replies short and quick enough for a call',
      'Turning a conversation into a structured summary',
    ],
    build: 'A voice agent that asks five questions and writes up the answers.',
    project: 'a67bb871-153d-4c0d-93cf-356193233e83',
  },
  {
    id: 'coding',
    title: 'Coding with Python and Java',
    line: 'Start from zero and learn to think in code, with AI as a helper and not a shortcut.',
    learn: [
      'Variables, loops, functions and objects, one small step at a time',
      'Reading an error and fixing it yourself',
      'Using AI to explain code without letting it do the learning',
      'Going from small scripts to a working app',
    ],
    build: 'A small program that solves a problem you actually have.',
    project: '99c8903d-8e87-4313-b9bd-f07e7d68f6eb',
  },
  {
    id: 'shipping',
    title: 'Shipping AI apps',
    line: 'The part tutorials skip: turning a demo into something people can rely on.',
    learn: [
      'A FastAPI backend with a real database behind the model',
      'Test sets, so you know a change made things better',
      'Prompt injection, permissions and keeping keys secret',
      'Docker, deployment and watching the cost',
    ],
    build: 'Your own AI app, tested and live on a link you can share.',
    project: 'gd-admin-dashboard',
  },
]

// What each build teaches. `short` shows on cards, `points` on the project page.
export const lessons = {
  'a67bb871-153d-4c0d-93cf-356193233e83': {
    short: 'How a voice agent listens, thinks and speaks',
    points: [
      'Follow one call through speech to text, the LLM and text to speech.',
      'See how follow-up questions come from what the candidate actually said.',
      'Learn to turn a free-flowing conversation into fields a system can store.',
    ],
  },
  '1e75e24a-a587-46d2-84dc-1a1d47b9254d': {
    short: 'Getting structured, explainable output from an LLM',
    points: [
      'Make a model return JSON you can validate, not paragraphs you have to parse.',
      'Split the work: the LLM reads the message, a scoring engine does the maths.',
      'Plan a fallback for when the AI provider is slow or down.',
    ],
  },
  resolveai: {
    short: 'Agent pipelines with rules, evidence and human approval',
    points: [
      'Break one big prompt into small LangGraph steps you can test.',
      'Keep money and eligibility decisions in code, never in the model.',
      'Add an approval step before the AI does anything risky.',
    ],
  },
  '99c8903d-8e87-4313-b9bd-f07e7d68f6eb': {
    short: 'How real-time apps keep everyone in sync',
    points: [
      'Learn what a WebSocket does that a normal request can’t.',
      'Use rooms to send each update only to the people who need it.',
      'Protect a live connection with JWT login.',
    ],
  },
  'gd-admin-dashboard': {
    short: 'Designing a dashboard around real decisions',
    points: [
      'Start from the questions a team asks, then choose the charts.',
      'Model a pipeline as clear stages, from new lead to active client.',
      'Give each role only the access it needs.',
    ],
  },
}

// "Learn with me": ways to learn
export const formats = [
  { title: 'Hands-on workshop', desc: 'One topic, laptops open. Everyone leaves with something that runs.' },
  { title: 'College or school session', desc: 'AI for students, from the first prompt to a first project.' },
  { title: 'Team training', desc: 'Your team learns to automate its own manual work, using its real tasks.' },
  { title: 'AI counselling for companies', desc: 'We look at how you work today and decide what AI should take over first.' },
]

// "How a session runs": 5 steps
export const sessionSteps = [
  { step: '01', title: 'Start with a problem', desc: 'Something real and annoying, not a definition.' },
  { step: '02', title: 'See it working', desc: 'We open a finished build and use it first.' },
  { step: '03', title: 'Take it apart', desc: 'What each part does, and why it’s there.' },
  { step: '04', title: 'Build your version', desc: 'Your idea, your keyboard. I’m there when it breaks.' },
  { step: '05', title: 'Test and explain it', desc: 'If you can explain it, you’ve learned it.' },
]

export const teachingRules = [
  { title: 'Plain words first', desc: 'If an idea needs jargon to sound smart, I haven’t explained it well enough yet.' },
  { title: 'Everyone builds', desc: 'Watching isn’t learning. Each topic ends with something you made yourself.' },
  { title: 'Show the broken version', desc: 'Wrong answers, bad prompts, failed runs. That’s where the useful lessons are.' },
  { title: 'Ideas over tools', desc: 'Tools change every few months. I teach what still makes sense after they do.' },
]

// From the CV
export const training = [
  { title: 'AI and ML Engineering', meta: 'Diploma course, Codeyoung', when: 'Dec 2023 to Jul 2025' },
  { title: 'Python', meta: 'Diploma course, Codeyoung', when: 'Jul 2022 to Oct 2023' },
  { title: 'Web Development', meta: 'Diploma course, Codeyoung', when: 'Dec 2020 to Oct 2022' },
  { title: 'National Junior Coding Championship', meta: 'Finalist', when: '2024' },
  { title: 'School Hackathon', meta: 'Winner', when: '2023' },
]

// "How I find the problem"
export const problemQuestions = [
  { q: 'What do you do again and again?', why: 'Repeated work is the first place to look. If it happens every day, fixing it pays off every day.' },
  { q: 'Where does it slow down or go wrong?', why: 'The annoying step is often not the real one. I follow the task from start to finish until I find where it gets stuck.' },
  { q: 'Where does the information live?', why: 'In a sheet, an inbox, or one person’s head? A tool can only help if it can reach what it needs.' },
  { q: 'Does this need AI, or just a rule?', why: 'If a simple rule can do it, use the rule. It’s cheaper, faster and easier to trust.' },
  { q: 'What should a person still decide?', why: 'Money, hiring and anything you can’t undo stay with a human. We agree on that before we build.' },
]

// "Case study": told only from what the project does. Add measured numbers here if you have them.
export const caseStudy = {
  project: 'a67bb871-153d-4c0d-93cf-356193233e83',
  title: 'The recruiters who spent their day dialling',
  intro: 'A business case study. A recruitment team had to speak to every candidate before deciding who was worth a proper interview. The calls ate up hours, and the notes had to be typed up after each one.',
  hard: [
    ['Every call is different', 'A fixed form doesn’t work. A good screener listens, then asks the next question based on the answer.'],
    ['The notes matter as much as the call', 'If the answers don’t reach the hiring system, someone still has to type them in.'],
    ['Hiring decisions affect people', 'AI can collect answers and suggest a next step. A recruiter should still make the decision.'],
  ],
  before: ['Open the candidate’s record', 'Dial the number', 'Ask the same first-round questions', 'Write notes by hand', 'Type everything into the system', 'Decide who moves ahead'],
  after: [
    ['Recruiter', 'Picks candidates in Zoho Recruit'],
    ['AI', 'Calls and asks questions based on the job'],
    ['AI', 'Follows up on what the candidate says'],
    ['AI', 'Writes a summary, a rating and a next step'],
    ['AI', 'Saves it all to Zoho Recruit'],
    ['Recruiter', 'Reads the summary and decides'],
  ],
  result: 'First-round screening now runs without a recruiter on the phone. Six manual steps became two, and both are the ones that need human judgement.',
  lesson: 'Don’t ask “where can we add AI?”. Write down every step, mark the ones that need a person, and automate what’s left.',
}

// "Courses": full outlines
export const courses = [
  {
    id: 'ai-tools', title: 'AI tools for everyday work', length: '4 weeks',
    who: 'Students, teachers and working professionals. No coding.',
    weeks: [
      ['Meet the tools', 'What ChatGPT, Claude and Gemini do well, where they fail, and how to pick one for a task.'],
      ['Ask better', 'Role, context, examples and format. Turn a vague request into a prompt you can reuse.'],
      ['Use it for real work', 'Research, writing, presentations, planning and spreadsheets, using your own tasks.'],
      ['Check and stay safe', 'Catch made-up answers, protect private data, and know when not to use AI.'],
    ],
    project: 'A personal AI toolkit: your best prompts and tools for five tasks you do every week.',
  },
  {
    id: 'ai-automation', title: 'AI automation for beginners', length: '6 weeks',
    who: 'Business teams, freelancers and students. No coding to start.',
    weeks: [
      ['Find the manual work', 'Map a task step by step and choose what’s worth automating.'],
      ['Your first workflow', 'Triggers, actions and connecting two apps in n8n.'],
      ['Work with data', 'Forms, sheets, conditions, and what an API and a webhook are.'],
      ['Add AI', 'Use a model to sort, summarise and draft inside a workflow.'],
      ['When things break', 'Errors, retries, alerts, and approval by a person.'],
      ['Build and present', 'Finish your own workflow, test it and explain it to the group.'],
    ],
    project: 'A working automation that takes one manual task off your plate, or your team’s.',
  },
  {
    id: 'python', title: 'Python from zero', length: '8 weeks',
    who: 'Complete beginners who want to move towards AI.',
    weeks: [
      ['First programs', 'Variables, input, output and reading error messages.'],
      ['Decisions and loops', 'Make a program choose and repeat.'],
      ['Functions', 'Break a big problem into small, reusable pieces.'],
      ['Lists and dictionaries', 'Store, search and organise data.'],
      ['Files and libraries', 'Read real files and use code that others have written.'],
      ['Talk to the internet', 'APIs, JSON and using live data.'],
      ['Call an AI model', 'Send a prompt from Python and use the answer in your program.'],
      ['Final project', 'Plan it, build it, put it on GitHub and explain it.'],
    ],
    project: 'A Python app that uses an AI model and has its own page on your GitHub.',
  },
  {
    id: 'java', title: 'Java from zero', length: '8 weeks',
    who: 'School and college students who want strong programming basics.',
    weeks: [
      ['First programs', 'How Java runs, variables, data types and input.'],
      ['Decisions and loops', 'Conditions, loops and tracing code by hand.'],
      ['Methods and arrays', 'Reuse code and work with many values at once.'],
      ['Classes and objects', 'Model real things in code.'],
      ['Object-oriented ideas', 'Inheritance, interfaces and keeping data safe inside a class.'],
      ['Collections and errors', 'Lists, maps and handling exceptions.'],
      ['Files and data', 'Save, load and search records.'],
      ['Final project', 'Plan it, build it, put it on GitHub and explain it.'],
    ],
    project: 'A small Java app, like a library or marks manager, that saves its data.',
  },
]

// "Career roadmap": five stages for each goal: [stage, what to do, proof you're ready]
export const careers = [
  {
    id: 'automation', goal: 'AI automation specialist', line: 'You like fixing how work gets done, and you don’t want to code all day.',
    roles: 'Automation intern, no-code developer, operations associate, freelance automation builder',
    stages: [
      ['Learn the basics', 'AI tools, prompting, and mapping a process step by step.', 'You can draw any task as a flow.'],
      ['Pick up the tools', 'n8n, spreadsheets, forms, webhooks and simple APIs.', 'Three small workflows that run by themselves.'],
      ['Solve a real problem', 'Automate something for a shop, a teacher, a club or your family’s business.', 'One person who uses it every week.'],
      ['Show your work', 'Write each one up: the problem, the flow and what changed. Record a two-minute demo.', 'A portfolio with three clear case studies.'],
      ['Start applying', 'Internships and small paid projects. Lead with the demo, not the certificate.', 'You can explain every step without notes.'],
    ],
  },
  {
    id: 'ai-dev', goal: 'AI developer', line: 'You want to build chatbots, agents and AI apps yourself.',
    roles: 'AI intern, junior AI engineer, GenAI developer, junior Python developer',
    stages: [
      ['Learn the basics', 'Python until you can solve small problems alone, plus Git and GitHub.', 'Ten small programs on GitHub.'],
      ['Pick up the tools', 'APIs, databases, FastAPI and calling AI models from code.', 'An app that does something useful with an AI model.'],
      ['Go deeper', 'RAG, agents and testing AI answers.', 'A chatbot that shows sources and says when it doesn’t know.'],
      ['Show your work', 'Put two projects online, with a clear README for each.', 'Links that open and work on a phone.'],
      ['Start applying', 'Internships, open source and junior roles. Practise explaining your choices.', 'You can say why you built it that way.'],
    ],
  },
  {
    id: 'software', goal: 'Software developer', line: 'You want strong programming skills that work in any industry.',
    roles: 'Software intern, junior Java or Python developer, backend intern',
    stages: [
      ['Learn the basics', 'One language, Java or Python. Don’t switch halfway.', 'You can write a small program without a tutorial.'],
      ['Pick up the tools', 'Data structures, SQL, Git and testing.', 'Regular problem practice and clean commits.'],
      ['Build something complete', 'An app with a login, a database and an API.', 'A friend can use it without your help.'],
      ['Show your work', 'Deploy it, write it up and ask for code reviews.', 'Two finished projects, not ten half-done ones.'],
      ['Start applying', 'Campus roles, internships and hackathons. Use AI to practise interviews.', 'You can solve a new problem out loud.'],
    ],
  },
]

// Your own route, from the CV
export const myPath = [
  ['2020', 'Started a web development diploma course'],
  ['2022', 'Added Python'],
  ['2023', 'First freelance projects, then AI and ML'],
  ['2025', 'Software internship, then AI work at Growing Digitally'],
  ['Now', 'Teaching students and businesses'],
]
