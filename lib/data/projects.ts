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
      "Drop in spreadsheets of clients, workers and tasks. It finds the mistakes, fixes most of them in one click, and builds a schedule around your rules. Anything it cannot fit says why.",
    detail:
      "The scheduler is plain TypeScript, tested on random data against every limit. Gemini only turns sentences into rules and filters, so it never edits the data or touches the plan.",
    credit: "Solo project",
    image: {
      src: "/screenshots/data-alchemist.webp",
      alt: "Data Alchemist showing a schedule of workers by phase, with priorities and rules beside it",
    },
    tags: ["Next.js", "TypeScript", "Zustand", "TanStack Table", "Gemini"],
    demo: "https://data-alchemist-woad-five.vercel.app/",
    code: "https://github.com/mathpalnaman/data-alchemist",
  },
  {
    title: "CricFolio",
    description: "A cricket tournament site with player registration, match listings and leaderboards.",
    detail: "The React front end talks to a separate FastAPI backend.",
    credit: "Team of four",
    image: { src: "/screenshots/cricfolio.webp", alt: "CricFolio home page with a gold trophy" },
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
