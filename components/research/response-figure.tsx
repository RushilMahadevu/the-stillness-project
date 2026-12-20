"use client"

import { useId, useState } from "react"

import { study } from "@/lib/study"
import { PixelIcon } from "@/components/ui/pixel-icon"

const responses = Array.from({ length: study.respondents }, (_, index) => index)

export function ResponseFigure() {
  const group = useId()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const finding = study.findings[selectedIndex]

  return (
    <section
      className="window-frame response-figure"
      id="findings"
      aria-labelledby={group}
    >
      <header className="window-titlebar">
        <h2 id={group}>
          <PixelIcon name="chart-line" /> Survey findings
        </h2>
        <p>{study.respondents} responses</p>
      </header>

      <fieldset className="response-options">
        <legend className="sr-only">Choose a survey finding</legend>
        {study.findings.map((option, index) => (
          <label key={option.label}>
            <input
              className="sr-only"
              type="radio"
              name={group}
              checked={selectedIndex === index}
              onChange={() => setSelectedIndex(index)}
            />
            <span>{option.shortLabel}</span>
          </label>
        ))}
      </fieldset>

      <div className="window-screen response-screen">
        <div className="response-result" aria-live="polite" aria-atomic="true">
          <p className="response-value" key={finding.value}>
            {finding.value}
          </p>
          <p>
            <strong>
              {finding.label} · {finding.count} of {study.respondents}
            </strong>
          </p>
          <p>{finding.detail}</p>
        </div>

        <div className="response-dots" aria-hidden="true">
          {responses.map((index) => (
            <span key={index} data-filled={index < finding.count} />
          ))}
        </div>
        <p className="response-key">Each square represents one response.</p>
      </div>
    </section>
  )
}
