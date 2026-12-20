"use client"

import type { CSSProperties, ReactNode } from "react"
import { useEffect, useRef, useState } from "react"

import { study } from "@/lib/study"
import { PixelIcon } from "@/components/ui/pixel-icon"

import { ResponseFigure } from "./response-figure"

const findingCount = study.findings.length

function getScrollRange(scene: HTMLElement, stage: HTMLElement) {
  const stageHeight = stage.offsetHeight

  return {
    start:
      window.scrollY +
      scene.getBoundingClientRect().top +
      Math.max(0, stageHeight - window.innerHeight),
    distance: scene.offsetHeight - stageHeight,
  }
}

export function HomeIntro({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const steps = useRef<HTMLDivElement>(null)
  const [scrollStory, setScrollStory] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [announcement, setAnnouncement] = useState("")

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const update = () => setScrollStory(motion.matches)

    update()
    motion.addEventListener("change", update)
    return () => motion.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!scrollStory || !scene.current || !stage.current) return

    const sceneElement = scene.current
    const stageElement = stage.current
    const stepsElement = steps.current
    const dots = stageElement.querySelector<HTMLElement>(".response-dots")
    let frame = 0
    let lastProgress = -1
    let lastRevealCount = -1

    const updateFinding = () => {
      frame = 0
      const { start, distance } = getScrollRange(sceneElement, stageElement)
      if (distance <= 0) return

      const progress = Math.min(
        findingCount,
        Math.max(0, ((window.scrollY - start) / distance) * findingCount)
      )
      const progressStep = Math.floor(progress * 16) / 16
      if (lastProgress !== progressStep) {
        stepsElement?.style.setProperty(
          "--intro-progress",
          String(progressStep)
        )
        lastProgress = progressStep
      }

      const index = Math.min(findingCount - 1, Math.floor(progress))
      const previousCount = study.findings[index - 1]?.count ?? 0
      const count = study.findings[index].count
      const fill = Math.min(1, (progress - index) / 0.78)
      const revealCount = Math.round(
        previousCount + (count - previousCount) * fill
      )
      if (lastRevealCount !== revealCount) {
        dots?.style.setProperty("--reveal-count", String(revealCount))
        lastRevealCount = revealCount
      }
      setSelectedIndex(index)
    }

    const queueFinding = () => {
      if (!frame) frame = window.requestAnimationFrame(updateFinding)
    }

    const measureStage = () => {
      const offset = Math.min(0, window.innerHeight - stageElement.offsetHeight)
      stageElement.style.setProperty("--intro-stage-top", `${offset}px`)
      queueFinding()
    }

    const observer = new ResizeObserver(measureStage)
    observer.observe(stageElement)
    window.addEventListener("resize", measureStage)
    window.addEventListener("scroll", queueFinding, { passive: true })
    measureStage()

    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measureStage)
      window.removeEventListener("scroll", queueFinding)
      window.cancelAnimationFrame(frame)
      stageElement.style.removeProperty("--intro-stage-top")
      dots?.style.removeProperty("--reveal-count")
    }
  }, [scrollStory])

  const scrollToFinding = (
    index: number,
    position: number,
    behavior: ScrollBehavior
  ) => {
    if (!scene.current || !stage.current) return

    const { start, distance } = getScrollRange(scene.current, stage.current)
    const progress = (index + position) / findingCount
    window.scrollTo({ top: start + distance * progress, behavior })
  }

  const selectFinding = (index: number) => {
    const finding = study.findings[index]
    setSelectedIndex(index)
    setAnnouncement(
      `${finding.label}, ${finding.value}, ${finding.count} of ${study.respondents}. ${finding.detail}`
    )
    if (scrollStory) scrollToFinding(index, 0.85, "instant")
  }

  const hasNextFinding = scrollStory && selectedIndex < findingCount - 1

  return (
    <section
      id="home-intro"
      className="home-intro blue-screen"
      aria-labelledby="journal-title"
      data-scroll-story={scrollStory}
    >
      <div className="home-intro-stage">
        <div className="research-site journal-hero">{children}</div>
        <a className="intro-scroll" href="#findings-story">
          Explore the findings <PixelIcon name="arrow-right" />
        </a>
      </div>
      <div className="findings-story" id="findings-story" ref={scene}>
        <div className="home-intro-stage findings-stage" ref={stage}>
          <div className="research-site findings-stage-inner">
            <ResponseFigure
              selectedIndex={selectedIndex}
              onSelect={selectFinding}
            />
            <p className="sr-only" aria-live="polite">
              {announcement}
            </p>
          </div>
          <div className="intro-controls">
            <a
              className="intro-scroll"
              href="#study-overview"
              onClick={(event) => {
                if (
                  hasNextFinding &&
                  !event.metaKey &&
                  !event.ctrlKey &&
                  !event.shiftKey &&
                  !event.altKey
                ) {
                  event.preventDefault()
                  scrollToFinding(selectedIndex + 1, 0.06, "smooth")
                }
              }}
            >
              {hasNextFinding
                ? "Scroll for the next finding"
                : "Continue to the study"}
              <PixelIcon name="arrow-right" />
            </a>
            {scrollStory && (
              <div className="intro-steps" ref={steps} aria-hidden="true">
                {study.findings.map((finding, index) => (
                  <span
                    key={finding.label}
                    data-current={index === selectedIndex}
                    style={{ "--step-index": index } as CSSProperties}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
