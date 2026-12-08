import { ArrowRight } from 'lucide-react'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import { cn } from '~/utils/cn'
import { skillCategories } from '~/utils/constant/my-skills'
import { SectionTitle } from '~/components/molecules/section-title'

import { ACCENT_MAP } from './accent-styles'
import { SkillStackCard } from './skill-stack-card'

const STICKY_OFFSET_PX = 80
const START_HOLD = 0.14
const END_HOLD = 0.08
const LERP_FACTOR = 0.14
const SNAP_EPSILON = 0.4

const MySkillsSection = (): JSX.Element => {
  const runwayRef = useRef<HTMLDivElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const targetXRef = useRef<number>(0)
  const currentXRef = useRef<number>(0)
  const maxXRef = useRef<number>(0)
  const activeIdxRef = useRef<number>(0)
  const rafIdRef = useRef<number>(0)

  const [translateX, setTranslateX] = useState<number>(0)
  const [activeIndex, setActiveIndex] = useState<number>(0)

  const totalCards = skillCategories.length

  const animateTrack = useCallback((): void => {
    const diff = targetXRef.current - currentXRef.current

    if (Math.abs(diff) <= SNAP_EPSILON) {
      currentXRef.current = targetXRef.current
      setTranslateX(currentXRef.current)
      rafIdRef.current = 0
      return
    }

    currentXRef.current += diff * LERP_FACTOR
    setTranslateX(currentXRef.current)
    rafIdRef.current = window.requestAnimationFrame(animateTrack)
  }, [])

  const scheduleAnimation = useCallback((): void => {
    if (rafIdRef.current === 0) {
      rafIdRef.current = window.requestAnimationFrame(animateTrack)
    }
  }, [animateTrack])

  const syncFromScroll = useCallback((): void => {
    const runwayEl = runwayRef.current
    const viewportEl = viewportRef.current
    const trackEl = trackRef.current

    if (runwayEl === null || viewportEl === null || trackEl === null || window.innerWidth < 1024) {
      return
    }

    const maxTranslate = Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth)
    maxXRef.current = maxTranslate

    const rect = runwayEl.getBoundingClientRect()
    const scrollableDistance = runwayEl.offsetHeight - (window.innerHeight - STICKY_OFFSET_PX)
    if (scrollableDistance <= 0) return

    const scrolled = STICKY_OFFSET_PX - rect.top
    const rawProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance))
    const horizontalProgress = Math.max(
      0,
      Math.min(1, (rawProgress - START_HOLD) / (1 - START_HOLD - END_HOLD))
    )

    targetXRef.current = horizontalProgress * maxTranslate
    scheduleAnimation()

    const nextIndex = Math.min(
      totalCards - 1,
      Math.max(0, Math.round(horizontalProgress * (totalCards - 1)))
    )
    if (nextIndex !== activeIdxRef.current) {
      activeIdxRef.current = nextIndex
      setActiveIndex(nextIndex)
    }
  }, [scheduleAnimation, totalCards])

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

  const handleSelectCategory = useCallback(
    (index: number): void => {
      const safeIndex = Math.max(0, Math.min(totalCards - 1, index))
      const runwayEl = runwayRef.current
      if (runwayEl === null || window.innerWidth < 1024) {
        setActiveIndex(safeIndex)
        return
      }

      const scrollableDistance = runwayEl.offsetHeight - (window.innerHeight - STICKY_OFFSET_PX)
      if (scrollableDistance <= 0) return

      const runwayTop = runwayEl.getBoundingClientRect().top + window.scrollY
      const cardProgress = totalCards > 1 ? safeIndex / (totalCards - 1) : 0
      const targetProgress =
        safeIndex === 0 ? START_HOLD * 0.5 : START_HOLD + cardProgress * (1 - START_HOLD - END_HOLD)
      const targetY = runwayTop - STICKY_OFFSET_PX + targetProgress * scrollableDistance
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    },
    [totalCards]
  )

  return (
    <section id="my-skills" className="mx-auto w-full max-w-7xl px-4 py-16">
      {/* Desktop Horizontal Scroll Showcase Runway */}
      <div className="hidden lg:block">
        <div className="mb-4 flex justify-center">
          <SectionTitle title="My Skills" />
        </div>

        <div
          ref={runwayRef}
          className="relative"
          style={{ height: `${Math.max(360, totalCards * 72)}vh` }}
        >
          <div className="sticky top-20 flex flex-col pt-3">
            {/* Keep Scrolling Cue + Interactive Stack Quick-Jump Pills */}
            <div className="mb-4 flex flex-col items-center text-center">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                <span>Full-stack, mobile, desktop &amp; cybersecurity. Keep scrolling</span>
                <ArrowRight className="h-4 w-4 text-sky-500" />
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {skillCategories.map((cat, idx) => {
                  const isActive = idx === activeIndex
                  const styles = ACCENT_MAP[cat.accent]
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        handleSelectCategory(idx)
                      }}
                      className={cn(
                        'rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-300',
                        isActive
                          ? styles.pillActive
                          : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:border-slate-700'
                      )}
                    >
                      {cat.eyebrow}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Horizontal Masked Viewport */}
            <div ref={viewportRef} className="w-full overflow-hidden py-1">
              <div
                ref={trackRef}
                className="flex items-stretch gap-5 will-change-transform"
                style={{
                  transform: `translate3d(-${translateX}px, 0, 0)`
                }}
              >
                {skillCategories.map((category) => (
                  <SkillStackCard key={category.id} category={category} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Swipeable Horizontal Carousel */}
      <div className="block lg:hidden">
        <div className="mb-8 flex flex-col items-center text-center">
          <SectionTitle title="My Skills" />
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <span>Swipe horizontally to explore every stack</span>
            <ArrowRight className="h-4 w-4 text-sky-500" />
          </p>
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {skillCategories.map((category) => (
            <SkillStackCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default MySkillsSection
