export type Book = {
  id: string;
  title: string;
  summary: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
};

export const books: Book[] = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    summary:
      "Small habits compound into remarkable results over time.\nJames Clear shows that identity-based habits beat goal-based willpower.\nMake cues obvious, cravings attractive, responses easy, and rewards satisfying.\nNever miss twice — one slip is human, two starts a new pattern.\nEnvironment design matters more than motivation for lasting change.\nTiny 1% improvements daily lead to being 37x better in a year.",
    question: "What is the core idea behind atomic habits?",
    options: [
      "Big goals require big actions",
      "Small consistent changes compound over time",
      "Willpower is the only driver of change",
      "Habits cannot be changed after age 25",
    ],
    correctIndex: 1,
  },
  {
    id: "deep-work",
    title: "Deep Work",
    summary:
      "Cal Newport argues that focused, distraction-free work is increasingly rare and valuable.\nShallow work — emails, meetings, notifications — fills the day but creates little value.\nDeep work requires rituals, scheduled blocks, and aggressive boundary-setting.\nQuit social media unless it clearly serves a professional goal.\nEmbrace boredom to rebuild your ability to concentrate.\nThe ability to focus without distraction is a superpower in the knowledge economy.",
    question: "What does Cal Newport define as 'deep work'?",
    options: [
      "Working longer hours than colleagues",
      "Professional activities performed in a state of distraction-free concentration",
      "Multitasking across several projects",
      "Checking email every 15 minutes",
    ],
    correctIndex: 1,
  },
  {
    id: "power-of-now",
    title: "The Power of Now",
    summary:
      "Eckhart Tolle teaches that psychological suffering comes from identifying with the thinking mind.\nThe present moment is the only place where life actually happens.\nObserving thoughts without judgment dissolves their power over you.\nThe ego creates conflict by clinging to past pain and future anxiety.\nPresence is not a technique but a way of being.\nStillness and awareness are the antidote to compulsive mental noise.",
    question: "According to Tolle, where does true life occur?",
    options: [
      "In memories of the past",
      "In plans for the future",
      "In the present moment",
      "In social media feeds",
    ],
    correctIndex: 2,
  },
  {
    id: "ikigai",
    title: "Ikigai",
    summary:
      "Ikigai is the Japanese concept of a reason for being that gives life meaning.\nIt sits at the intersection of what you love, what you're good at, what the world needs, and what you can be paid for.\nOkinawans who live longest have strong community ties and purposeful daily routines.\nNever retire from meaningful work — stay engaged with small, joyful activities.\nMindful eating, gentle movement, and social connection sustain longevity.\nFinding your ikigai reduces stress and increases daily satisfaction.",
    question: "What does 'ikigai' roughly translate to?",
    options: [
      "A reason for being",
      "A type of meditation",
      "A Japanese diet plan",
      "A martial art",
    ],
    correctIndex: 0,
  },
  {
    id: "essentialism",
    title: "Essentialism",
    summary:
      "Greg McKeown argues that almost everything is noise — only a few things matter.\nThe disciplined pursuit of less allows you to contribute more on what counts.\nSay no gracefully to protect your highest priorities.\nTrade the busy badge for the right to do less but better.\nEliminate the trivial many to focus on the vital few.\nEssentialism is not about doing more — it's about doing the right things.",
    question: "What is the essentialist approach?",
    options: [
      "Do everything asked of you",
      "Pursue less but better on what truly matters",
      "Work 80 hours per week",
      "Avoid all commitments entirely",
    ],
    correctIndex: 1,
  },
  {
    id: "digital-minimalism",
    title: "Digital Minimalism",
    summary:
      "Cal Newport proposes a philosophy of technology use focused on intentional value.\nDigital clutter steals attention the way physical clutter steals space.\nTake a 30-day digital declutter to reset your relationship with screens.\nSchedule high-quality leisure to replace low-quality scrolling.\nLeave your phone behind for walks, meals, and conversations.\nTechnology should serve your deeply held values, not undermine them.",
    question: "What is digital minimalism?",
    options: [
      "Deleting all technology forever",
      "Intentionally using only tech that strongly supports your values",
      "Using every app available",
      "Never taking breaks from screens",
    ],
    correctIndex: 1,
  },
  {
    id: "the-shallows",
    title: "The Shallows",
    summary:
      "Nicholas Carr explores how the internet rewires our brains for shallow thinking.\nHyperlinks and notifications fragment attention into bite-sized bursts.\nDeep reading and sustained reflection become harder with constant connectivity.\nNeuroplasticity means our tools shape us as much as we shape them.\nThe web's design favors skimming over understanding.\nProtecting depth requires conscious resistance to the medium's defaults.",
    question: "What is Carr's main concern about the internet?",
    options: [
      "It makes us physically stronger",
      "It rewires brains toward shallow, scattered thinking",
      "It has no effect on cognition",
      "It only affects older adults",
    ],
    correctIndex: 1,
  },
  {
    id: "stolen-focus",
    title: "Stolen Focus",
    summary:
      "Johann Hari investigates why collective attention spans are collapsing.\nTech companies profit from keeping users in endless engagement loops.\nSleep deprivation, pollution, and stress all degrade focus capacity.\nIndividual willpower alone cannot fix systemic attention theft.\nCollective action and regulation may be needed alongside personal boundaries.\nReclaiming focus is a political and social challenge, not just personal.",
    question: "What does Hari argue is stealing our focus?",
    options: [
      "Only personal weakness",
      "Systemic forces including tech design and environment",
      "Reading books",
      "Getting enough sleep",
    ],
    correctIndex: 1,
  },
  {
    id: "indistractable",
    title: "Indistractable",
    summary:
      "Nir Eyal separates traction (actions toward your values) from distraction (anything else).\nAll motivation is about escaping discomfort — understand the internal trigger.\nTimeboxing gives every minute a job so idle gaps don't invite scrolling.\nHack back external triggers by redesigning notification settings.\nPrecommitment pacts with friends increase accountability.\nBecoming indistractable is a skill built through practice, not deprivation.",
    question: "How does Eyal define distraction?",
    options: [
      "Any action that moves you away from what you intended",
      "Only social media use",
      "Working on important tasks",
      "Taking scheduled breaks",
    ],
    correctIndex: 0,
  },
  {
    id: "flow",
    title: "Flow",
    summary:
      "Mihaly Csikszentmihalyi describes flow as complete absorption in an optimally challenging activity.\nClear goals, immediate feedback, and balance of skill and challenge enable flow.\nFlow experiences are autotelic — rewarding in themselves, not for external payoff.\nDistraction is the enemy of flow; single-tasking is essential.\nPeople report highest life satisfaction during flow states.\nDesigning work and hobbies for flow increases meaning and performance.",
    question: "What characterizes a 'flow' state?",
    options: [
      "Mindless scrolling",
      "Complete absorption in a challenging, rewarding activity",
      "Multitasking several apps",
      "Constant interruption",
    ],
    correctIndex: 1,
  },
];

export function getRandomBook(): Book {
  return books[Math.floor(Math.random() * books.length)];
}
