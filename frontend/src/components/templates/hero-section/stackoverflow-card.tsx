import CountUp from 'react-countup'
import React, { useEffect, useState } from 'react'

import { cn } from '~/utils/cn'
import { Card } from '~/components/atoms/card'
import { responseDataSchema } from '~/utils/types'
import { TropyIcon } from '~/utils/icons/TropyIcon'

type TStackOverflowCardProps = {
  className?: string
}

export const StackOverflowCard = ({ className }: TStackOverflowCardProps): JSX.Element => {
  const [totalReputation, setTotalReputation] = useState<number>(1)

  const fetchData = async (): Promise<void> => {
    try {
      const response = await fetch(
        'https://api.stackexchange.com/2.3/users/14108225/reputation?site=stackoverflow'
      )
      const rawData = await response.json()

      // Validate the response data against the schema
      const parsedData = responseDataSchema.parse(rawData)

      // Calculate the total reputation
      const total = parsedData.items.reduce((sum, item) => sum + item.reputation_change, 0)

      setTotalReputation(total)
    } catch {
      throw new Error('Something went wrong')
    }
  }

  useEffect(() => {
    void fetchData()
  }, [])

  return (
    <div className={cn('absolute right-0 z-20', className)}>
      <Card
        className={cn(
          'relative w-full max-w-[240px] border border-slate-200/50 backdrop-blur-xl',
          'border-white/20 bg-white/40 shadow-lg dark:border-slate-800/50',
          'transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-slate-900/40'
        )}
      >
        <div className="px-6 py-3">
          <TropyIcon className="h-8 w-8 sm:h-14 sm:w-14" />
          <p className="pt-1 text-sm font-bold text-slate-800 dark:text-slate-300 sm:text-base">
            <CountUp start={1} end={totalReputation} duration={4} enableScrollSpy />+ Stack Overflow
            Reputation
          </p>
        </div>
      </Card>
    </div>
  )
}
