import React, { useEffect, useMemo, useRef, useState } from 'react'

import { cn } from '~/utils/cn'
import { Experience } from '~/utils/constant/experiences'

type RoadmapNode = {
  exp: Experience
  index: number
  x: number
  y: number
  isRight: boolean
}

type PathMetrics = {
  totalLength: number
  nodeLengths: number[]
}

type OrbPoint = {
  x: number
  y: number
}

type ExperienceRoadmapProps = {
  experiences: Experience[]
  activeIndex: number
  progress: number
  onSelect: (index: number) => void
}

const VIEWBOX_WIDTH = 380
const TOP_PAD = 48
const BOTTOM_PAD = 48
const STEP_Y = 88
const RIGHT_X = 232
const LEFT_X = 148

const buildRoadPath = (nodes: RoadmapNode[]): string => {
  if (nodes.length === 0) return ''

  const first = nodes[0]
  const last = nodes[nodes.length - 1]

  const segments: string[] = [
    `M ${first.x - 42} ${first.y - 42} Q ${first.x} ${first.y - 30} ${first.x} ${first.y}`
  ]

  for (let i = 0; i < nodes.length - 1; i++) {
    const curr = nodes[i]
    const next = nodes[i + 1]
    const ctrlOffset = STEP_Y * 0.56
    segments.push(
      `C ${curr.x} ${curr.y + ctrlOffset}, ${next.x} ${next.y - ctrlOffset}, ${next.x} ${next.y}`
    )
  }

  const tailEndX = last.isRight ? last.x - 42 : last.x + 42
  segments.push(`Q ${last.x} ${last.y + 30} ${tailEndX} ${last.y + 42}`)

  return segments.join(' ')
}

export const ExperienceRoadmap = ({
  experiences,
  activeIndex,
  progress,
  onSelect
}: ExperienceRoadmapProps): JSX.Element => {
  const pathRef = useRef<SVGPathElement | null>(null)
  const [metrics, setMetrics] = useState<PathMetrics>({
    totalLength: 0,
    nodeLengths: []
  })
  const [orbPoint, setOrbPoint] = useState<OrbPoint | null>(null)

  const nodes = useMemo<RoadmapNode[]>(() => {
    return experiences.map((exp, index) => {
      const isRight = index % 2 === 0
      return {
        exp,
        index,
        x: isRight ? RIGHT_X : LEFT_X,
        y: TOP_PAD + index * STEP_Y,
        isRight
      }
    })
  }, [experiences])

  const viewBoxHeight = useMemo<number>(() => {
    if (nodes.length === 0) return 300
    return TOP_PAD + (nodes.length - 1) * STEP_Y + BOTTOM_PAD
  }, [nodes.length])

  const roadPath = useMemo<string>(() => buildRoadPath(nodes), [nodes])

  useEffect(() => {
    const pathEl = pathRef.current
    if (pathEl === null || nodes.length === 0) return

    const totalLength = pathEl.getTotalLength()
    const samples = 400
    const sampledPoints: Array<{ len: number; x: number; y: number }> = []

    for (let s = 0; s <= samples; s++) {
      const len = (s / samples) * totalLength
      const pt = pathEl.getPointAtLength(len)
      sampledPoints.push({ len, x: pt.x, y: pt.y })
    }

    const nodeLengths = nodes.map((node) => {
      let bestLen = 0
      let bestDist = Number.POSITIVE_INFINITY
      for (const sp of sampledPoints) {
        const dx = sp.x - node.x
        const dy = sp.y - node.y
        const dist = dx * dx + dy * dy
        if (dist < bestDist) {
          bestDist = dist
          bestLen = sp.len
        }
      }
      return bestLen
    })

    setMetrics({ totalLength, nodeLengths })
  }, [nodes, roadPath])

  const currentLength = useMemo<number>(() => {
    if (metrics.nodeLengths.length === 0) return 0
    if (metrics.nodeLengths.length === 1) return metrics.nodeLengths[0]

    const clamped = Math.max(0, Math.min(1, progress))
    const scaled = clamped * (metrics.nodeLengths.length - 1)
    const segIdx = Math.min(Math.floor(scaled), metrics.nodeLengths.length - 2)
    const segT = scaled - segIdx

    const startLen = metrics.nodeLengths[segIdx]
    const endLen = metrics.nodeLengths[segIdx + 1]
    return startLen + (endLen - startLen) * segT
  }, [metrics.nodeLengths, progress])

  useEffect(() => {
    const pathEl = pathRef.current
    if (pathEl === null || metrics.totalLength <= 0) return

    const safeLen = Math.max(0, Math.min(metrics.totalLength, currentLength))
    const pt = pathEl.getPointAtLength(safeLen)
    setOrbPoint({ x: pt.x, y: pt.y })
  }, [currentLength, metrics.totalLength])

  const dashOffset =
    metrics.totalLength > 0 ? Math.max(0, metrics.totalLength - currentLength) : 9999

  return (
    <div className="relative mx-auto w-full max-w-[380px] select-none">
      <svg
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${viewBoxHeight}`}
        className="h-auto w-full overflow-visible"
        aria-label="Career roadmap"
      >
        <defs>
          <linearGradient id="roadmap-progress-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
          <filter id="roadmap-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Road Base */}
        <path
          d={roadPath}
          fill="none"
          strokeWidth={24}
          strokeLinecap="round"
          className="stroke-slate-200 transition-colors duration-500 dark:stroke-slate-800/90"
        />

        {/* Subtle Inner Road Edge */}
        <path
          d={roadPath}
          fill="none"
          strokeWidth={20}
          strokeLinecap="round"
          className="stroke-slate-100 transition-colors duration-500 dark:stroke-slate-900/70"
        />

        {/* Center Dashed Lane Line */}
        <path
          d={roadPath}
          fill="none"
          strokeWidth={2}
          strokeDasharray="6 8"
          strokeLinecap="round"
          className="stroke-slate-300 dark:stroke-slate-700"
        />

        {/* Animated Scroll Progress Path */}
        <path
          ref={pathRef}
          d={roadPath}
          fill="none"
          stroke="url(#roadmap-progress-grad)"
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={metrics.totalLength > 0 ? metrics.totalLength : 9999}
          strokeDashoffset={dashOffset}
          filter="url(#roadmap-glow)"
        />

        {/* Traveling Glowing Orb Indicator */}
        {orbPoint !== null && (
          <g transform={`translate(${orbPoint.x}, ${orbPoint.y})`}>
            <circle r={10} className="fill-sky-400/30 dark:fill-orange-400/30" />
            <circle
              r={5.5}
              className="fill-white stroke-indigo-500 dark:stroke-orange-400"
              strokeWidth={2.5}
            />
          </g>
        )}
      </svg>

      {/* Interactive HTML Nodes Overlay (Crisp Logos + Labels) */}
      <div className="pointer-events-none absolute inset-0">
        {nodes.map((node) => {
          const isReached = node.index <= activeIndex
          const isActive = node.index === activeIndex
          const leftPercent = (node.x / VIEWBOX_WIDTH) * 100
          const topPercent = (node.y / viewBoxHeight) * 100

          return (
            <button
              key={node.exp.id}
              type="button"
              onClick={() => {
                onSelect(node.index)
              }}
              style={{
                left: `${leftPercent}%`,
                top: `${topPercent}%`
              }}
              className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              aria-label={`View ${node.exp.company.name} experience`}
            >
              {/* Node Circle */}
              <div
                className={cn(
                  'relative flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300',
                  isActive
                    ? 'scale-110 border-orange-500 bg-white shadow-lg shadow-orange-500/30 ring-4 ring-orange-500/20 dark:bg-slate-900'
                    : isReached
                    ? 'border-indigo-500 bg-white shadow-md shadow-indigo-500/20 dark:bg-slate-900'
                    : 'border-slate-300 bg-slate-100 opacity-75 hover:opacity-100 dark:border-slate-700 dark:bg-slate-800'
                )}
              >
                <img
                  src={node.exp.company.image}
                  alt={node.exp.company.name}
                  className={cn(
                    'h-7 w-7 rounded-full object-contain transition-all duration-300',
                    !isReached && 'grayscale group-hover:grayscale-0'
                  )}
                />
                {isActive && (
                  <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-orange-500 dark:border-slate-900"></span>
                  </span>
                )}
              </div>

              {/* Company Label + Year */}
              <div
                className={cn(
                  'absolute top-1/2 -translate-y-1/2 whitespace-nowrap transition-all duration-300',
                  node.isRight ? 'right-16 text-right' : 'left-16 text-left'
                )}
              >
                <p
                  className={cn(
                    'text-xs font-bold leading-tight transition-colors duration-300 sm:text-sm',
                    isActive
                      ? 'text-slate-900 dark:text-white'
                      : isReached
                      ? 'text-slate-700 dark:text-slate-300'
                      : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'
                  )}
                >
                  {node.exp.company.name.length > 20
                    ? node.exp.company.name.split('(')[0].trim()
                    : node.exp.company.name}
                </p>
                <p
                  className={cn(
                    'text-[11px] font-medium',
                    isActive
                      ? 'text-orange-500 dark:text-orange-400'
                      : 'text-slate-400 dark:text-slate-500'
                  )}
                >
                  {node.exp.yearFrom} - {node.exp.yearTo}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
