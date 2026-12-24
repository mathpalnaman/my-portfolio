import { Header } from "@/components/layout/header"
import { Hero } from "@/components/sections/hero"
import { Library } from "@/components/sections/library"
import { Projects } from "@/components/sections/projects"
import { Experience } from "@/components/sections/experience"
import { Skills } from "@/components/sections/skills"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/layout/footer"

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-board focus:px-4 focus:py-2 focus:text-board-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Library />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
