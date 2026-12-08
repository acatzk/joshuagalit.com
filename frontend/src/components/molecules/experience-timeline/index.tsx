import React from 'react'

import { cn } from '~/utils/cn'
import { nunito } from '~/utils/font'
import { Experience } from '~/utils/constant/experiences'

type ExperienceTimeLineProps = {
  exp: Experience
  isLast?: boolean
}

export const ExperienceTimeLine = ({
  exp,
  isLast = false
}: ExperienceTimeLineProps): JSX.Element => {
  return (
    <div
      className="relative mt-16 flex items-start gap-x-6 sm:gap-x-12 md:gap-x-24"
      data-aos="fade-up"
      data-aos-offset="400"
      data-aos-delay={exp.delay}
    >
      <div className="flex items-start space-x-2 self-stretch sm:space-x-6 md:space-x-8">
        <div className="relative hidden shrink-0 rounded bg-slate-100 py-1 text-center shadow-md dark:bg-slate-800 md:flex md:w-32 md:items-center md:justify-center">
          <span className="relative z-20 whitespace-nowrap px-2 text-sm font-bold">
            {cn(exp.yearFrom + ' - ' + exp.yearTo)}
          </span>
          <span className="absolute -right-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-slate-100 dark:bg-slate-800"></span>
        </div>
        <div className="flex flex-col items-center self-stretch pt-0.5">
          <span className="h-6 w-6 shrink-0 rounded-full bg-sky-500"></span>
          {!isLast && (
            <span className="mt-2 w-1.5 flex-1 rounded-full bg-slate-200 dark:bg-slate-700"></span>
          )}
        </div>
      </div>
      <div className="flex-1 pb-8">
        <h1 className={cn(nunito.className, 'text-2xl font-bold md:text-3xl')}>{exp.jobTitle}</h1>
        <div className="flex flex-wrap items-start gap-x-4 sm:items-center">
          <img
            src={exp.company.image}
            className={cn(exp.company.name.includes('Northgate') ? 'w-8' : 'w-14')}
            alt=""
          />
          <p className="font-semibold text-slate-700 dark:text-slate-400 md:text-lg">
            {exp.company.name} • {exp.company.position}
          </p>
        </div>
        <p
          className="mt-4 text-sm text-slate-600 dark:text-slate-400 md:pr-24 md:text-base lg:pr-32"
          dangerouslySetInnerHTML={{ __html: exp.description }}
        />
      </div>
    </div>
  )
}
