import { CopyButton } from "@/components/copy-button"
import { Detector } from "@/components/detector"

const INSTALL = "npm i hinglish-profanity"

const links = [
  { label: "npm", href: "https://www.npmjs.com/package/hinglish-profanity" },
  { label: "Maven Central", href: "https://central.sonatype.com/artifact/io.github.mathpalnaman/hinglish-profanity" },
  { label: "Source on GitHub", href: "https://github.com/mathpalnaman/hinglish-profanity" },
]

export function Library() {
  return (
    <section id="library" className="bg-board py-20 text-board-ink lg:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <h2 className="h-section">My library knows “land” is not a swear word.</h2>
          <div className="reveal max-w-[38rem] self-end text-board-soft">
            <p>
              Spell a certain vulgar Hindi word in English letters and you get “land”. A filter that romanizes first
              flags innocent sentences. hinglish-profanity matches Hindi in its own script before it transliterates, so
              the two stay apart.
            </p>
            <p className="mt-4">
              This is the published package running in your browser. Nothing you type leaves the page.
            </p>
          </div>
        </div>

        <Detector />

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-board-line pt-6">
          <div className="flex flex-wrap items-center gap-x-3">
            <code className="font-mono text-base text-sign">{INSTALL}</code>
            <CopyButton text={INSTALL} label="Copy" />
          </div>
          <p className="text-board-soft">TypeScript and Java 17, same results in both. No dependencies. MIT.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
