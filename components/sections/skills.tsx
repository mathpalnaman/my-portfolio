import { skills } from "@/lib/data/skills"

export function Skills() {
  return (
    <section id="skills" className="pb-20 lg:pb-28">
      <div className="wrap">
        <h2 className="h-section">Tools I work with</h2>
        <dl className="mt-10 border-b border-line lg:mt-14">
          {skills.map(({ title, items }) => (
            <div key={title} className="reveal grid gap-x-10 gap-y-1 border-t border-line py-6 lg:grid-cols-[22rem_1fr]">
              <dt className="text-xl font-bold lg:pt-1">{title}</dt>
              <dd className="text-2xl leading-snug">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
