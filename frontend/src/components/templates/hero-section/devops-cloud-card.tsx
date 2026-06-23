import React from 'react'
import { Cloud } from 'lucide-react'

import { cn } from '~/utils/cn'
import { Card } from '~/components/atoms/card'

type TDevOpsCloudCardProps = {
  className?: string
}

export const DevOpsCloudCard = ({ className }: TDevOpsCloudCardProps): JSX.Element => {
  return (
    <div className={cn('absolute right-[350px] z-20 sm:right-[400px]', className)}>
      <Card
        className={cn(
          'relative w-full max-w-[220px] border border-slate-200/50 backdrop-blur-xl',
          'border-white/20 bg-white/40 shadow-lg dark:border-slate-800/50',
          'transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-slate-900/40'
        )}
      >
        <div className="flex items-center gap-x-3 px-4 py-3">
          <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-500">
            <Cloud size={20} className="animate-bounce" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Cloud & DevOps</h3>
            <p className="text-[10px] font-medium text-slate-600 dark:text-slate-400">
              Deployment & Scaling
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
