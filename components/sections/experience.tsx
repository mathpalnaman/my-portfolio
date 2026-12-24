import { stops } from "@/lib/data/experience"

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="wrap">
        <h2 className="h-section">Experience</h2>

        {/* One route line, newest stop first. The line sits behind the markers and ends at the last stop. */}
        <ol className="mt-10 lg:mt-14">
          {stops.map((stop, i) => (
            <li key={stop.title} className="relative pb-14 pl-12 last:pb-0 sm:pl-16">
              {i < stops.length - 1 && (
                <span aria-hidden className="route absolute bottom-0 left-[11px] top-4 w-2.5 bg-sign" />
              )}
              <span aria-hidden className="stop absolute left-0 top-1 size-8 rounded-full border-[6px] border-ink bg-page" />
              <div className="reveal flex flex-wrap items-baseline justify-between gap-x-8">
                <h3 className="font-display text-3xl leading-tight sm:text-5xl">{stop.title}</h3>
                <p className="font-semibold">{stop.period}</p>
              </div>
              <p className="mt-1 text-soft">{stop.place}</p>
              {stop.summary && <p className="mt-4 max-w-[42rem]">{stop.summary}</p>}
              {stop.work && (
                <dl className="mt-8">
                  {stop.work.map(({ name, text }) => (
                    <div key={name} className="relative grid gap-x-10 gap-y-1 py-4 lg:grid-cols-[18rem_1fr]">
                      <dt className="text-xl font-bold">
                        <span
                          aria-hidden
                          className="stop absolute -left-10 top-[1.4rem] size-4 rounded-full border-[3px] border-ink bg-page sm:-left-14"
                        />
                        {name}
                      </dt>
                      <dd className="reveal max-w-[44rem]">{text}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
