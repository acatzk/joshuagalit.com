import React from 'react'
import Image from 'next/image'
import { Github, Link, Star } from 'lucide-react'

import { cn } from '~/utils/cn'
import { nunito, openSans } from '~/utils/font'
import { Badge } from '~/components/atoms/badge'
import { Button } from '~/components/atoms/button'
import { IProject } from '~/utils/constant/my-projects'
import useScreenCondition from '~/hooks/useScreenCondition'
import { Card, CardContent, CardTitle } from '~/components/atoms/card'

type ProjectCardProps = {
  project: IProject
}

export const ProjectCard = ({ project }: ProjectCardProps): JSX.Element => {
  const { title, description, demoUrl, imageUrl, rating, sourceCodeUrl, tags } = project

  const isMediumScreen = useScreenCondition('(max-width: 768px)')

  const renderRatings = (count: number): JSX.Element[] => {
    const filledStars = Array.from({ length: count }, (_, index) => (
      <Star key={cn('filled-' + index)} fill="#f59e0b" size={20} stroke="none" />
    ))
    const emptyStars = Array.from({ length: 5 - count }, (_, index) => (
      <Star key={cn('empty-' + index)} size={20} stroke="#94a3b8" strokeWidth={1} />
    ))
    return [...filledStars, ...emptyStars]
  }

  return (
    <Card className="group select-none border-slate-200/50 bg-white/60 shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-indigo-400/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/40">
      <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
        <Image
          src={imageUrl}
          width={500}
          height={256}
          priority
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <CardContent className="mt-4 text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-x-1">{renderRatings(rating)}</div>
        <CardTitle className={cn(nunito.className, 'mt-2')}>{title}</CardTitle>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {tags.map((tag, idx) => (
            <Badge variant="secondary" key={idx}>
              {tag}
            </Badge>
          ))}
        </div>
        <p className={cn(openSans.className, 'mt-2 text-sm')}>{description}</p>
        <div
          className={cn(
            'mt-6 grid gap-x-4',
            sourceCodeUrl !== '' && demoUrl !== '' ? 'grid-cols-2' : 'grid-cols-1'
          )}
        >
          {sourceCodeUrl !== '' && (
            <Button
              variant="primary"
              size={isMediumScreen ? 'lg' : 'xl'}
              className="relative rounded-sm text-base"
              onClick={() => window.open(sourceCodeUrl, '_blank')}
            >
              <Github size={18} className="absolute left-4" />
              Code
            </Button>
          )}
          {demoUrl !== '' && (
            <Button
              variant={sourceCodeUrl !== '' ? 'outline' : 'primary'}
              size={isMediumScreen ? 'lg' : 'xl'}
              className="relative rounded-sm text-base"
              onClick={() => window.open(demoUrl, '_blank')}
            >
              <Link size={18} className="absolute left-4" />
              Demo
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
