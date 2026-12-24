export interface Stop {
  title: string
  place: string
  period: string
  summary?: string
  work?: { name: string; text: string }[]
}

// Source: public/naman-mathpal-resume.pdf. Role-level wording only; no internal metrics on the public site.
export const stops: Stop[] = [
  {
    title: "Full Stack Developer",
    place: "Synonyms Online Pvt. Ltd., Delhi",
    period: "Jan 2026 to now",
    work: [
      {
        name: "Consultations",
        text: "Laravel service behind live astrology sessions: session lifecycle, routing to several astrologers at once, no-show handling and per-minute billing. Closed ownership and data-leak holes in its API.",
      },
      {
        name: "Customer and astrologer apps",
        text: "Next.js booking and consultation flows, a Razorpay wallet with top-up mid-session, and a chat layer that can swap providers. Built the astrologer portal from scratch.",
      },
      {
        name: "Access control",
        text: "Rebuilt admin permissions in React and TypeScript to match the Spring Boot backend, with a sidebar driven by what each person may see.",
      },
      {
        name: "Approvals",
        text: "Extended maker-checker approvals across the admin, with revision history and change diffs.",
      },
      {
        name: "Finance admin",
        text: "Wallet ledgers, a withdrawal state machine, and a commission engine that can dry-run before it touches money.",
      },
      {
        name: "AI support bot",
        text: "Node.js and GPT-4o mini, with prompts built for caching and simple questions answered without calling the model.",
      },
      {
        name: "Gurukul LMS",
        text: "In development, with me as the only developer. Moodle 5.3 extended entirely through plugins, with Google sign-in and Zoom live classes.",
      },
    ],
  },
  {
    title: "Front End Development Intern",
    place: "Softsource Technolabs, remote",
    period: "Apr to Jul 2024",
    summary: "Built responsive React and Tailwind pages and integrated REST APIs with the backend team.",
  },
  {
    title: "B.Tech, Computer Science Engineering",
    place: "KCC Institute of Technology and Management, Greater Noida",
    period: "2021 to 2025",
  },
]
