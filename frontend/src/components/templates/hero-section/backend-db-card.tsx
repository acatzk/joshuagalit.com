import React from 'react'
import { Database } from 'lucide-react'

import { cn } from '~/utils/cn'
import { Card } from '~/components/atoms/card'

type TBackendDbCardProps = {
  className?: string
}

export const BackendDbCard = ({ className }: TBackendDbCardProps): JSX.Element => {
  return (
    <div className={cn('absolute bottom-[480px] right-[120px] z-20 sm:right-[280px]', className)}>
      <Card
        className={cn(
          'relative w-full max-w-[220px] border border-slate-200/50 backdrop-blur-xl',
          'border-white/20 bg-white/40 shadow-lg dark:border-slate-800/50',
          'transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-slate-900/40'
        )}
      >
        <div className="flex items-center gap-x-3 px-4 py-3">
          <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-500">
            <Database size={20} className="animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">API & Database</h3>
            <p className="text-[10px] font-medium text-slate-600 dark:text-slate-400">
              Robust Backend Systems
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
