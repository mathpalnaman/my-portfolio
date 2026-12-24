"use client"

import { useState, type ReactNode } from "react"
import { detect, type Match } from "hinglish-profanity"

const samples = [
  "D@mn, that piece of land was cheap.",
  "I bought a new piece of land today.",
  "Shitij Dikshit approved the analysis.",
  "What the c r a p is this regex?",
  "साला फिर से क्रैश हो गया",
]

const howFound: Record<Match["method"], string> = {
  exact: "spelled out",
  spaced: "spaced out or masked",
  leet: "symbols for letters",
  phrase: "as a phrase",
  "vowel-drop": "missing vowels",
}

const script: Record<Match["lang"], string> = {
  en: "English",
  "hi-deva": "Hindi",
  "hi-latin": "Hinglish",
}

/** Splits the text at each match so matched ranges can be painted behind the textarea. */
function highlight(text: string, matches: Match[]) {
  const out: ReactNode[] = []
  let at = 0
  for (const m of matches) {
    if (m.index < at) continue // overlapping match, already painted
    out.push(text.slice(at, m.index))
    out.push(
      <mark key={m.index} className="strike rounded-sm text-transparent">
        {text.slice(m.index, m.endIndex)}
      </mark>,
    )
    at = m.endIndex
  }
  out.push(text.slice(at))
  return out
}

// The textarea and its painted backdrop must share every metric or the marks drift.
const field =
  "col-start-1 row-start-1 w-full whitespace-pre-wrap break-words p-5 text-3xl font-semibold leading-[1.35] sm:p-8 sm:text-4xl sm:leading-[1.35] xl:text-5xl xl:leading-[1.35]"

export function Detector() {
  const [text, setText] = useState(samples[0])
  const { matches } = detect(text)

  return (
    <div className="reveal mt-12 lg:mt-16">
      <label htmlFor="detector" className="text-lg font-semibold">
        Type a sentence in English, Hindi or Hinglish
      </label>
      <div className="mt-3 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_22rem]">
        <div className="grid rounded-md ring-2 ring-inset ring-board-line transition-shadow focus-within:ring-sign">
          <div aria-hidden className={`${field} min-h-[9rem] lg:min-h-[13rem] text-transparent`}>
            {highlight(text, matches)}
            {"\u200b"}
          </div>
          <textarea
            id="detector"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={160}
            spellCheck={false}
            autoComplete="off"
            aria-describedby="detector-result"
            placeholder="Your sentence"
            className={`${field} resize-none overflow-hidden bg-transparent caret-sign outline-none placeholder:text-board-soft`}
          />
        </div>

        <div id="detector-result" aria-live="polite" className="min-h-[7rem]">
          {matches.length === 0 ? (
            <p className="text-2xl font-semibold">{text.trim() ? "Nothing flagged." : "Type something to check."}</p>
          ) : (
            <ul className="space-y-5">
              {matches.map((m) => (
                <li key={`${m.index}-${m.term}`}>
                  <p className="text-2xl font-semibold">
                    Flagged “{m.matchedText}”{m.matchedText.toLowerCase() !== m.term && <> as “{m.term}”</>}
                  </p>
                  <p className="mt-1 text-board-soft">
                    {script[m.lang]}, {howFound[m.method]}. Severity {m.severity} of 4, {m.confidence} confidence.
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {samples.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={s === text}
            onClick={() => setText(s)}
            className="min-h-11 rounded-md px-4 py-2 text-left text-base font-medium ring-1 ring-inset ring-board-line transition-colors hover:ring-board-ink aria-pressed:bg-sign aria-pressed:text-sign-ink aria-pressed:ring-sign"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
