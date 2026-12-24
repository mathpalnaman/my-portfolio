export interface Project {
  title: string
  description: string
  detail: string
  /** Who built it. Checked against GitHub contributors. */
  credit: string
  image: { src: string; alt: string }
  tags: string[]
  demo: string
  code: string
}

// Only verified facts. hinglish-profanity has its own section.
export const projects: Project[] = [
  {
    title: "Data Alchemist",
    description:
      "Turns a team and a job list into a weekly schedule. It fixes the mistakes in the lists, gives each job to someone with the right skills on a day they work, and says why anything did not fit.",
    detail:
      "The scheduler is plain TypeScript, tested on random weeks against every limit. Gemini only turns sentences into rules and filters, so it never edits the lists or touches the plan.",
    credit: "Solo project",
    image: {
      src: "/screenshots/data-alchemist.webp",
      alt: "Data Alchemist showing a week of home repair jobs by person and day, with priorities and rules beside it",
    },
    tags: ["Next.js", "TypeScript", "Zustand", "TanStack Table", "Gemini"],
    demo: "https://data-alchemist-woad-five.vercel.app/",
    code: "https://github.com/mathpalnaman/data-alchemist",
  },
  {
    title: "CricFolio",
    description: "A site for local cricket, in English and Hindi. Find a tournament by city, send your entry on WhatsApp, or host your own.",
    detail: "The React front end talks to a separate FastAPI backend, and falls back to labelled samples when it is down.",
    credit: "Team of four",
    image: { src: "/screenshots/cricfolio.webp", alt: "CricFolio home page: a batter in the nets under the words Where will you play next?" },
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "FastAPI"],
    demo: "https://cricket-gules.vercel.app/",
    code: "https://github.com/mathpalnaman/cricfolio",
  },
  {
    title: "Vichaar",
    description: "Checks a startup idea against existing patents and companies, then suggests how to sharpen it.",
    detail: "React with Clerk sign-in, on a FastAPI service.",
    credit: "Contributor to a team project",
    image: { src: "/screenshots/vichaar.webp", alt: "Vichaar home page: Validate your ideas with AI-powered analysis" },
    tags: ["React", "FastAPI", "Clerk", "Tailwind CSS"],
    demo: "https://vichaar-rho.vercel.app/",
    code: "https://github.com/mathpalnaman/Vichaar",
  },
]
