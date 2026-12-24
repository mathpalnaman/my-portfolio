import { SITE } from "@/lib/site"

export function Hero() {
  return (
    <section className="bg-stage text-stage-ink">
      <div className="wrap pb-12 pt-6 sm:pb-16 lg:pt-8">
        <div className="signboard">
          <p lang="hi" className="signboard-name hang font-display leading-[1.2] [--fit:19] sm:[--fit:8.4]">
            {SITE.nameHindi}
          </p>
          <h1 className="signboard-name font-display leading-[0.92] tracking-[-0.015em] [--fit:27] sm:whitespace-nowrap sm:[--fit:14]">
            {SITE.name}
          </h1>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div className="enter max-w-[46rem] text-stage-text [--wait:0.25s]">
            <p className="text-2xl font-medium leading-snug sm:text-3xl sm:leading-snug">
              Full-stack developer in Delhi NCR. I build web platforms end to end, from React and Next.js front ends to
              Laravel and Node.js services, with the payments, permissions and approvals in between.
            </p>
            <p className="mt-4 text-lg text-stage-soft">
              Now at Synonyms Online. Open to full-time roles and freelance projects.
            </p>
          </div>
          <div className="enter flex flex-wrap gap-3 [--wait:0.4s]">
            <a href={`mailto:${SITE.email}`} className="btn bg-stage-ink text-stage hover:bg-stage-hover">
              Email me
            </a>
            <a
              href={SITE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn ring-2 ring-inset ring-stage-ink hover:bg-stage-ink hover:text-stage"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
