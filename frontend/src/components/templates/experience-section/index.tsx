import React, { useCallback, useEffect, useRef, useState } from 'react'

import { cn } from '~/utils/cn'
import { experiences } from '~/utils/constant/experiences'
import { SectionTitle } from '~/components/molecules/section-title'
import { ExperienceRoadmap } from '~/components/molecules/experience-roadmap'

import { ExperienceDetailCard } from './experience-detail-card'

const STICKY_OFFSET_PX = 80
const LERP_FACTOR = 0.14
const SNAP_EPSILON = 0.0005

const ExperienceSection = (): JSX.Element => {
  const runwayRef = useRef<HTMLDivElement | null>(null)
  const targetProgressRef = useRef<number>(0)
  const currentProgressRef = useRef<number>(0)
  const activeIndexRef = useRef<number>(0)
  const rafIdRef = useRef<number>(0)

  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [progress, setProgress] = useState<number>(0)

  const totalCount = experiences.length

  const animateProgress = useCallback((): void => {
    const diff = targetProgressRef.current - currentProgressRef.current

    if (Math.abs(diff) <= SNAP_EPSILON) {
      currentProgressRef.current = targetProgressRef.current
      setProgress(currentProgressRef.current)
      rafIdRef.current = 0
      return
    }

    currentProgressRef.current += diff * LERP_FACTOR
    setProgress(currentProgressRef.current)
    rafIdRef.current = window.requestAnimationFrame(animateProgress)
  }, [])

  const scheduleAnimation = useCallback((): void => {
    if (rafIdRef.current === 0) {
      rafIdRef.current = window.requestAnimationFrame(animateProgress)
    }
  }, [animateProgress])

  const syncFromScroll = useCallback((): void => {
    const runwayEl = runwayRef.current
    if (runwayEl === null || window.innerWidth < 1024) return

    const rect = runwayEl.getBoundingClientRect()
    const scrollableDistance = runwayEl.offsetHeight - (window.innerHeight - STICKY_OFFSET_PX)
    if (scrollableDistance <= 0) return

    const scrolled = STICKY_OFFSET_PX - rect.top
    const rawProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance))

    targetProgressRef.current = rawProgress
    scheduleAnimation()

    const nextIndex = Math.min(
      totalCount - 1,
      Math.max(0, Math.round(rawProgress * (totalCount - 1)))
    )
    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex
      setActiveIndex(nextIndex)
    }
  }, [scheduleAnimation, totalCount])

  useEffect(() => {
    syncFromScroll()
    window.addEventListener('scroll', syncFromScroll, { passive: true })
    window.addEventListener('resize', syncFromScroll, { passive: true })

    return () => {
      if (rafIdRef.current !== 0) {
        window.cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = 0
      }
      window.removeEventListener('scroll', syncFromScroll)
      window.removeEventListener('resize', syncFromScroll)
    }
  }, [syncFromScroll])

  const handleSelectStage = useCallback(
    (index: number): void => {
      const safeIndex = Math.max(0, Math.min(totalCount - 1, index))
      const targetProgress = totalCount > 1 ? safeIndex / (totalCount - 1) : 0
      const runwayEl = runwayRef.current

      if (runwayEl === null || window.innerWidth < 1024) {
        activeIndexRef.current = safeIndex
        setActiveIndex(safeIndex)
        targetProgressRef.current = targetProgress
        scheduleAnimation()
        return
      }

      const scrollableDistance = runwayEl.offsetHeight - (window.innerHeight - STICKY_OFFSET_PX)
      if (scrollableDistance <= 0) {
        activeIndexRef.current = safeIndex
        setActiveIndex(safeIndex)
        return
      }

      const runwayTop = runwayEl.getBoundingClientRect().top + window.scrollY
      const targetY = runwayTop - STICKY_OFFSET_PX + targetProgress * scrollableDistance
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    },
    [scheduleAnimation, totalCount]
  )

  return (
    <section id="experience" className="section">
      {/* Section Header */}
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="inline-flex justify-start" data-aos="fade-down" data-aos-delay="200">
          <SectionTitle title="Experience" />
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Scroll smoothly or click any milestone to explore my journey
        </p>
      </div>

      {/* Desktop Smooth Native Sticky Scroll Runway */}
      <div
        ref={runwayRef}
        className="relative hidden lg:block"
        style={{ height: `${Math.max(360, totalCount * 85)}vh` }}
      >
        <div className="sticky top-20 flex min-h-[calc(100vh-5.5rem)] items-center py-2">
          <div className="grid w-full grid-cols-12 items-center gap-10">
            <div className="col-span-5 flex items-center justify-center">
              <ExperienceRoadmap
                experiences={experiences}
                activeIndex={activeIndex}
                progress={progress}
                onSelect={handleSelectStage}
              />
            </div>
            <div className="col-span-7 flex items-center">
              <ExperienceDetailCard
                experiences={experiences}
                activeIndex={activeIndex}
                onSelect={handleSelectStage}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Interactive Milestone Switcher */}
      <div className="block lg:hidden">
        <div className="mb-6 flex gap-2.5 overflow-x-auto pb-2">
          {experiences.map((exp, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => {
                  handleSelectStage(idx)
                }}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all',
                  isActive
                    ? 'border-orange-500 bg-orange-500/10 text-orange-600 shadow-sm dark:text-orange-400'
                    : 'border-slate-200 bg-white/70 text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400'
                )}
              >
                <img
                  src={exp.company.image}
                  alt={exp.company.name}
                  className="h-4 w-4 rounded-full object-contain"
                />
                <span>{exp.yearFrom}</span>
              </button>
            )
          })}
        </div>
        <ExperienceDetailCard
          experiences={experiences}
          activeIndex={activeIndex}
          onSelect={handleSelectStage}
        />
      </div>
    </section>
  )
}

export default ExperienceSection
