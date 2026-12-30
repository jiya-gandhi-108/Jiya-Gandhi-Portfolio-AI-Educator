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
    project: '4a63acaa-c08b-47fa-8d1e-073ad33b7143',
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
    project: 'gd-website-chatbot',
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
    project: '1e75e24a-a587-46d2-84dc-1a1d47b9254d',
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
    project: 'whatsapp-ai-chatbot',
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
    project: 'e40d481d-b449-408d-abb0-d905c5585b7b',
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
    project: 'resolveai',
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
  'whatsapp-ai-chatbot': {
    short: 'RAG, from a question to a grounded answer',
    points: [
      'See how a question finds the right piece of a knowledge base.',
      'Reuse one retrieval pipeline across a website and WhatsApp.',
      'Turn a casual chat into a structured record with n8n.',
    ],
  },
  'gd-website-chatbot': {
    short: 'Chatbot design, and when to bring in a person',
    points: [
      'Use quick replies so people know what they can ask.',
      'Keep answers inside what the bot actually knows.',
      'Design a hand-off to a human that doesn’t feel like a dead end.',
    ],
  },
  'jiya-travel-website': {
    short: 'Telling a story with scroll and motion',
    points: [
      'Tie animation to scroll so it guides the eye.',
      'Build a full page by hand, without a framework.',
      'Make a simple form feel like part of the story.',
    ],
  },
  'aarna-real-estate': {
    short: 'Plain-language search that runs in the browser',
    points: [
      'Turn a sentence into search filters without calling an API.',
      'Handle several currencies without confusing the reader.',
      'Keep heavy photo galleries clear and easy to browse.',
    ],
  },
  'e40d481d-b449-408d-abb0-d905c5585b7b': {
    short: 'Multi-agent systems that check their own claims',
    points: [
      'Run agents in parallel and merge their results safely.',
      'Check every claim against a source that was really fetched.',
      'Set token and cost limits so an agent can’t run away.',
    ],
  },
  '1ec45006-c702-49fe-bec6-6da5aedc04d2': {
    short: 'Keeping many companies’ data apart in one app',
    points: [
      'Use row-level security, so the database itself blocks leaks.',
      'Prove that isolation with end-to-end tests.',
      'Put AI features behind their own gateway.',
    ],
  },
  '8d1e13bd-14b5-4def-bfdd-bd77bb835c2b': {
    short: 'How a CMS works underneath',
    points: [
      'Store page content in a database so non-coders can edit it.',
      'Cover the security basics: CSRF tokens and prepared statements.',
      'Do a lot with plain PHP and simple hosting.',
    ],
  },
  '88a77dcb-2bfe-4d10-8d78-5caca3e120d5': {
    short: 'Carts, stock and payments, step by step',
    points: [
      'Keep one cart in sync across every page.',
      'Check stock before checkout, not after payment.',
      'Follow a Razorpay payment from click to verification.',
    ],
  },
  'kukje-overseas-website': {
    short: 'Structuring a content-heavy website',
    points: [
      'Organise many services so visitors find theirs quickly.',
      'Connect a public form to a back office.',
      'Keep live announcements easy to update.',
    ],
  },
  'kukje-admin-dashboard': {
    short: 'Back offices that non-technical teams can run',
    points: [
      'Track the status of every enquiry in one place.',
      'Build simple editors for posts, banners and tickers.',
      'Export clean data to CSV.',
    ],
  },
  'neobrutalism-portfolio': {
    short: 'Committing to one visual style',
    points: [
      'Break down what makes neobrutalism work: borders, offsets, flat colour.',
      'Apply a few rules everywhere, so a page feels consistent.',
      'Use motion for personality without hurting readability.',
    ],
  },
  'dd36321d-2767-4aa7-bc7b-a7f9f5cac3ea': {
    short: 'Automation that runs on time, without AI',
    points: [
      'Use database triggers and scheduled functions for reminders.',
      'Send one alert through in-app, push and email.',
      'See why some problems need a rule and not a model.',
    ],
  },
  'rightland-india': {
    short: 'Explaining a complex process simply',
    points: [
      'Turn a long, technical process into a clear page.',
      'Decide what a first-time visitor needs to read first.',
      'Take a site from content to deployment.',
    ],
  },
  '4a63acaa-c08b-47fa-8d1e-073ad33b7143': {
    short: 'An AI pipeline where each agent has one job',
    points: [
      'Split writing into research, outline, draft, edit and SEO.',
      'Use a vector store as memory for a brand’s voice.',
      'Run long AI jobs in the background.',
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
