import React from 'react'

import { cn } from '~/utils/cn'
import { FigmaIcon as Figma } from '~/utils/icons/FigmaIcon'

type TFigmaIconProps = {
  className?: string
}

export const FigmaIcon = ({ className }: TFigmaIconProps): JSX.Element => {
  return (
    <div
      className={cn(
        'absolute bottom-[90px] right-[40px] z-20 rounded-full',
        'bg-slate-200 p-2.5 shadow-md dark:bg-slate-800',
        'transition-colors',
        className
      )}
      style={{ transitionDuration: '700ms' }}
    >
      <Figma className="h-9 w-9 sm:h-12 sm:w-12" />
    </div>
  )
}
