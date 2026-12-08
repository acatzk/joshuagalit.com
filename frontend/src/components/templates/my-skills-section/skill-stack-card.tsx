import React from 'react'
import Image from 'next/image'
import { Check } from 'lucide-react'

import { cn } from '~/utils/cn'
import { nunito } from '~/utils/font'
import { SkillCategory } from '~/utils/constant/my-skills'

import { ACCENT_MAP } from './accent-styles'
import { SkillVectorIcon } from './skill-vector-icon'

type SkillStackCardProps = {
  category: SkillCategory
}

export const SkillStackCard = ({ category }: SkillStackCardProps): JSX.Element => {
  const styles = ACCENT_MAP[category.accent]
  const isDense = category.skills.length > 8

  return (
    <div
      className={cn(
        'flex h-full w-[86vw] max-w-[420px] shrink-0 snap-center flex-col justify-between rounded-2xl border p-5 shadow-lg transition-all duration-300 lg:w-[430px] lg:max-w-none xl:w-[460px]',
        styles.card
      )}
    >
      <div>
        {/* Eyebrow Pill */}
        <span
          className={cn(
            'inline-flex rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider',
            styles.eyebrow
          )}
        >
          {category.eyebrow}
        </span>

        {/* Title & Subtitle */}
        <h3
          className={cn(
            nunito.className,
            'mt-2.5 text-xl font-extrabold leading-tight text-slate-900 dark:text-white xl:text-2xl'
          )}
        >
          {category.title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 xl:text-sm">
          {category.description}
        </p>

        {/* Inner Browser / Terminal Window Preview */}
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200/90 bg-white/90 shadow-inner dark:border-slate-800 dark:bg-slate-950/80">
          {/* Window Chrome Header */}
          <div className="flex items-center gap-2 border-b border-slate-200/80 bg-slate-100/90 px-3 py-1.5 dark:border-slate-800/90 dark:bg-slate-900/90">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {category.windowLabel}
            </span>
          </div>

          {/* Categorized Skill Grid */}
          <div
            className={cn('grid gap-2 p-3', isDense ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2')}
          >
            {category.skills.map((skill) => (
              <div
                key={skill.title}
                className={cn(
                  'flex items-center gap-2 rounded-lg border border-slate-200/70 bg-slate-50/80 px-2.5 py-1.5 transition-colors hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900/70 dark:hover:border-slate-700',
                  isDense && 'flex-col justify-center px-1.5 py-1.5 text-center'
                )}
              >
                {skill.image !== undefined ? (
                  <div className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                    <Image
                      src={skill.image}
                      alt={skill.title}
                      width={24}
                      height={24}
                      className={cn(
                        'h-5 w-5 object-contain',
                        skill.image.endsWith('.svg') && skill.title === 'Strapi CMS'
                          ? 'dark:brightness-200 dark:invert'
                          : ''
                      )}
                    />
                  </div>
                ) : (
                  <div
                    className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-md',
                      styles.iconBadge
                    )}
                  >
                    {skill.icon !== undefined ? <SkillVectorIcon icon={skill.icon} /> : null}
                  </div>
                )}
                <span
                  className={cn(
                    'truncate font-semibold text-slate-700 dark:text-slate-200',
                    isDense ? 'w-full text-[11px]' : 'text-xs'
                  )}
                >
                  {skill.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Checkmark Capability Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {category.highlights.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
          >
            <Check className={cn('h-3.5 w-3.5 shrink-0', styles.check)} />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
