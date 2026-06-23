import React from 'react'

import { cn } from '~/utils/cn'
import { NextJSIcon as NextJS } from '~/utils/icons/NextJSIcon'

type TNextJSIconProps = {
  className?: string
}

export const NextJSIcon = ({ className }: TNextJSIconProps): JSX.Element => {
  return (
    <NextJS
      className={cn(
        'absolute bottom-[250px] right-[30px] z-20 h-20',
        'w-20 scale-75 text-black sm:right-[80px] sm:scale-100',
        className
      )}
    />
  )
}
