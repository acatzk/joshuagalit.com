import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { cn } from '~/utils/cn'
import { nunito } from '~/utils/font'
import { Experience } from '~/utils/constant/experiences'

type ExperienceDetailCardProps = {
  experiences: Experience[]
  activeIndex: number
  onSelect: (index: number) => void
}

export const ExperienceDetailCard = ({
  experiences,
  activeIndex,
  onSelect
}: ExperienceDetailCardProps): JSX.Element => {
  const totalCount = experiences.length
  const activeExp = experiences[activeIndex] ?? experiences[0]
  const canGoPrev = activeIndex > 0
  const canGoNext = activeIndex < totalCount - 1

  return (
    <div className="flex w-full flex-col">
      <div
        key={activeExp.id}
        className={cn(
          'animate-exp-card relative overflow-hidden rounded-2xl border p-6 shadow-xl backdrop-blur-md transition-colors duration-500 sm:p-7',
          'bg-white/85 border-slate-200/80 dark:border-slate-800/90 dark:bg-slate-900/75'
        )}
      >
        {/* Subtle Top Accent Bar */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 via-indigo-500 to-sky-500" />

        {/* Header Row */}
        <div className="flex flex-wrap items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 shadow-sm dark:border-slate-700/80 dark:bg-slate-800/80">
            <img
              src={activeExp.company.image}
              alt={activeExp.company.name}
              className="h-10 w-10 object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-500 dark:text-orange-400">
              <span>
                Step {activeIndex + 1} of {totalCount}
              </span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span>
                {activeExp.yearFrom} - {activeExp.yearTo}
              </span>
            </div>
            <h3
              className={cn(
                nunito.className,
                'mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl'
              )}
            >
              {activeExp.jobTitle}
            </h3>
            <p className="mt-0.5 text-sm font-semibold text-slate-600 dark:text-slate-400 sm:text-base">
              {activeExp.company.name} • {activeExp.company.position}
            </p>
          </div>
        </div>

        {/* Description */}
        <div
          className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base"
          dangerouslySetInnerHTML={{ __html: activeExp.description }}
        />

        {/* Progress Dots Strip */}
        <div className="mt-5 flex items-center gap-1.5">
          {experiences.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelect(idx)
              }}
              aria-label={`Jump to ${item.company.name}`}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                idx === activeIndex
                  ? 'w-8 bg-gradient-to-r from-orange-500 to-indigo-500'
                  : idx < activeIndex
                  ? 'w-3 bg-indigo-400/70 dark:bg-indigo-500/70'
                  : 'w-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600'
              )}
            />
          ))}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="mt-4 flex items-center justify-between px-2 text-sm font-medium text-slate-500 dark:text-slate-400">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={() => {
            onSelect(activeIndex - 1)
          }}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors',
            canGoPrev
              ? 'cursor-pointer hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white'
              : 'cursor-not-allowed opacity-40'
          )}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <span className="font-semibold tabular-nums text-slate-600 dark:text-slate-300">
          {activeIndex + 1} / {totalCount}
        </span>

        <button
          type="button"
          disabled={!canGoNext}
          onClick={() => {
            onSelect(activeIndex + 1)
          }}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors',
            canGoNext
              ? 'cursor-pointer hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white'
              : 'cursor-not-allowed opacity-40'
          )}
        >
          <span>Next</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
