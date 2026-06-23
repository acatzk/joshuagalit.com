import React from 'react'

import { cn } from '~/utils/cn'
import { TailwindcssIcon } from '~/utils/icons/TailwindcssIcon'

type TTailwindIconProps = {
  className?: string
}

export const TailwindIcon = ({ className }: TTailwindIconProps): JSX.Element => {
  return (
    <div
      className={cn(
        'absolute bottom-[220px] right-[250px] z-20 rounded-full p-2.5',
        'shadow-md dark:bg-slate-800 sm:bottom-[220px] sm:right-[540px]',
        'transition-colors',
        className
      )}
      style={{ transitionDuration: '700ms' }}
    >
      <TailwindcssIcon className="h-12 w-12 text-[#38bdf8]" />
    </div>
  )
}
