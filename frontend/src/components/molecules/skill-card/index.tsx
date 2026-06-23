import React from 'react'
import Image from 'next/image'

import { cn } from '~/utils/cn'
import { Skill } from '~/utils/constant/my-skills'

export const SkillCard = ({ title, image }: Skill): JSX.Element => {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200/50 bg-white/60 shadow-sm backdrop-blur-sm',
        'transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] hover:border-indigo-400/60 hover:shadow-xl',
        'h-36 flex-1 dark:border-slate-800 dark:bg-slate-900/40 hover:dark:border-indigo-500/60'
      )}
    >
      <div className="flex h-full flex-col items-center justify-center space-y-3 p-4">
        <div className="relative flex h-12 w-12 items-center justify-center">
          <Image
            src={image}
            alt={title}
            width={48}
            height={48}
            className={cn(
              'h-12 w-12 object-contain',
              image.endsWith('.svg') && ['Strapi (CMS)'].includes(title)
                ? 'dark:brightness-200 dark:invert'
                : ''
            )}
            priority
          />
        </div>
        <h2 className="w-full truncate text-center text-sm font-semibold text-slate-700 dark:text-slate-200 sm:text-base">
          {title}
        </h2>
      </div>
    </div>
  )
}
