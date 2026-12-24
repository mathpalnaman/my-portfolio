import { SITE } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-board-line bg-board py-8 text-base text-board-soft">
      <div className="wrap flex flex-wrap justify-between gap-x-10 gap-y-2">
        <p>
          © {new Date().getFullYear()} {SITE.name}, {SITE.location}
        </p>
        <p>Set in Rozha One and Anek, two Indian type families drawn for Hindi and English.</p>
      </div>
    </footer>
  )
}
