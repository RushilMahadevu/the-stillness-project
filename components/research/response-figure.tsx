"use client"

import type { CSSProperties } from "react"
import { useId } from "react"

import { study } from "@/lib/study"
import { PixelIcon } from "@/components/ui/pixel-icon"

const responses = Array.from({ length: study.respondents }, (_, index) => index)

export function ResponseFigure({
  selectedIndex,
  onSelect,
}: {
  selectedIndex: number
  onSelect: (index: number) => void
}) {
  const group = useId()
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
              onChange={() => onSelect(index)}
            />
            <span>{option.shortLabel}</span>
          </label>
        ))}
      </fieldset>

      <div className="window-screen response-screen">
        <div className="response-result">
          {study.findings.map((item, index) => (
            <div
              className="response-reading"
              data-active={selectedIndex === index}
              aria-hidden={selectedIndex !== index}
              key={item.label}
            >
              <p className="response-value">{item.value}</p>
              <p>
                <strong>
                  {item.label} · {item.count} of {study.respondents}
                </strong>
              </p>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="response-visual">
          <div className="response-dots" aria-hidden="true">
            {responses.map((index) => (
              <span
                key={index}
                data-filled={index < finding.count}
                style={{ "--response-cell": index } as CSSProperties}
              />
            ))}
          </div>
          <p className="response-key">Each square represents one response.</p>
        </div>
      </div>
    </section>
  )
}
