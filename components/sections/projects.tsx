import Image from "next/image"
import { projects, type Project } from "@/lib/data/projects"

function Shot({ project, sizes, className }: { project: Project; sizes: string; className: string }) {
  return (
    <div className={`reveal group relative overflow-hidden rounded-md ring-1 ring-line ${className}`}>
      <Image src={project.image.src} alt={project.image.alt} fill sizes={sizes} className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
    </div>
  )
}

function Links({ project }: { project: Project }) {
  return (
    <p className="mt-5 flex gap-6 font-semibold">
      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link py-2">
        Open {project.title}
      </a>
      <a
        href={project.code}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} source code`}
        className="link py-2"
      >
        Code
      </a>
    </p>
  )
}

function Facts({ project }: { project: Project }) {
  return (
    <p className="text-base text-soft">
      {project.credit}. {project.tags.join(", ")}.
    </p>
  )
}

export function Projects() {
  const [lead, ...rest] = projects

  return (
    <section id="projects" className="pb-20 lg:pb-28">
      <div className="wrap">
        <h2 className="h-section">Projects</h2>

        <article className="mt-10 grid gap-x-12 gap-y-6 lg:mt-14 lg:grid-cols-[7fr_5fr]">
          <Shot project={lead} sizes="(min-width: 1024px) 55vw, 95vw" className="aspect-[16/10]" />
          <div className="reveal max-w-[38rem] lg:self-end">
            <h3 className="font-display text-5xl leading-tight lg:text-6xl">{lead.title}</h3>
            <Facts project={lead} />
            <p className="mt-4">{lead.description}</p>
            <p className="mt-3">{lead.detail}</p>
            <Links project={lead} />
          </div>
        </article>

        <div className="mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2 lg:mt-24">
          {rest.map((project) => (
            <article key={project.title}>
              <Shot project={project} sizes="(min-width: 768px) 48vw, 95vw" className="aspect-[1600/839]" />
              <h3 className="mt-6 font-display text-4xl leading-tight">{project.title}</h3>
              <Facts project={project} />
              <p className="mt-4 max-w-[38rem]">
                {project.description} {project.detail}
              </p>
              <Links project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
