import React from 'react'
import Image from 'next/image'

import { cn } from '~/utils/cn'
import { Skill } from '~/utils/constant/my-skills'

export const SkillCard = ({ title, image }: Skill): JSX.Element => {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200/50 bg-white/60 shadow-sm backdrop-blur-sm',
        'transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] hover:shadow-xl hover:border-indigo-400/60',
        'h-36 flex-1 dark:border-slate-800 dark:bg-slate-900/40 hover:dark:border-indigo-500/60'
      )}
    >
      <div className="flex flex-col items-center justify-center h-full p-4 space-y-3">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <Image
            src={image}
            alt={title}
            width={48}
            height={48}
            className={cn(
              'object-contain w-12 h-12',
              image.endsWith('.svg') && ['Strapi (CMS)'].includes(title)
                ? 'dark:invert dark:brightness-200'
                : ''
            )}
            priority
          />
        </div>
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200 text-center truncate w-full sm:text-base">
          {title}
        </h2>
      </div>
    </div>
  )
}
