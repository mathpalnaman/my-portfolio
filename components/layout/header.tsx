import { ThemeToggle } from "@/components/theme-toggle"

const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stage-line bg-stage text-stage-ink">
      <div className="wrap flex h-16 items-center justify-between gap-2 max-[359px]:justify-end">
        <a href="#main" className="py-2 font-display text-3xl leading-none max-[359px]:hidden">
          <span lang="hi">नमन</span>
          <span className="sr-only">Back to top</span>
        </a>
        <div className="flex items-center gap-4 sm:gap-8">
          <nav aria-label="Main" className="flex gap-4 text-base font-semibold sm:gap-8 sm:text-lg">
            {nav.map(({ href, label }) => (
              <a key={href} href={href} className="py-3 decoration-[3px] underline-offset-[6px] hover:underline">
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
