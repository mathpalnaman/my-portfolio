import { CopyButton } from "@/components/copy-button"
import { SITE } from "@/lib/site"

const links = [
  { label: SITE.phone, href: SITE.phoneHref },
  { label: "LinkedIn", href: SITE.linkedin, external: true },
  { label: "GitHub", href: SITE.github, external: true },
  { label: "Resume (PDF)", href: SITE.resume, external: true },
]

export function Contact() {
  const [user, domain] = SITE.email.split("@")

  return (
    <section id="contact" className="bg-stage py-20 text-stage-text lg:py-28">
      <div className="wrap">
        <h2 className="h-section text-stage-ink">Hiring, or have something to build?</h2>
        <p className="reveal mt-6 max-w-[38rem] text-2xl font-medium leading-snug">
          I’m open to full-time roles and freelance projects. Email reaches me fastest.
        </p>
        <div className="signboard reveal mt-12">
          <a
            href={`mailto:${SITE.email}`}
            className="link inline-block font-bold leading-tight tracking-[-0.02em] text-[length:clamp(1.5rem,7.4cqw,3rem)] sm:text-[length:clamp(2rem,4.6cqw,4.5rem)]"
          >
            {user}
            <wbr />@{domain}
          </a>
        </div>
        <div className="-ml-3 mt-3">
          <CopyButton text={SITE.email} label="Copy email address" />
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-xl font-semibold">
          {links.map(({ label, href, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="link inline-block py-2"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
