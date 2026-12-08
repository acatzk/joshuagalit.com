import { SkillCategoryAccent } from '~/utils/constant/my-skills'

export type AccentStyles = {
  card: string
  eyebrow: string
  iconBadge: string
  check: string
  pillActive: string
}

export const ACCENT_MAP: Record<SkillCategoryAccent, AccentStyles> = {
  sky: {
    card: 'border-sky-200/70 bg-gradient-to-b from-sky-50/90 via-white to-slate-50/90 dark:border-sky-500/20 dark:from-[#0f1d2e] dark:via-[#0d1522] dark:to-[#0a101b]',
    eyebrow: 'bg-sky-500/10 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300',
    iconBadge: 'bg-sky-500/10 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300',
    check: 'text-sky-600 dark:text-sky-400',
    pillActive: 'border-sky-500 bg-sky-500/15 text-sky-700 dark:text-sky-300'
  },
  orange: {
    card: 'border-orange-200/70 bg-gradient-to-b from-orange-50/90 via-white to-amber-50/40 dark:border-orange-500/20 dark:from-[#241812] dark:via-[#1b1411] dark:to-[#130f0d]',
    eyebrow: 'bg-orange-500/10 text-orange-700 dark:bg-orange-400/15 dark:text-orange-300',
    iconBadge: 'bg-orange-500/10 text-orange-600 dark:bg-orange-400/15 dark:text-orange-300',
    check: 'text-orange-600 dark:text-orange-400',
    pillActive: 'border-orange-500 bg-orange-500/15 text-orange-700 dark:text-orange-300'
  },
  emerald: {
    card: 'border-emerald-200/70 bg-gradient-to-b from-emerald-50/90 via-white to-teal-50/40 dark:border-emerald-500/20 dark:from-[#10231e] dark:via-[#0d1a17] dark:to-[#0a1311]',
    eyebrow: 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
    iconBadge: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300',
    check: 'text-emerald-600 dark:text-emerald-400',
    pillActive: 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
  },
  indigo: {
    card: 'border-indigo-200/70 bg-gradient-to-b from-indigo-50/90 via-white to-slate-50/90 dark:border-indigo-500/20 dark:from-[#16172d] dark:via-[#121324] dark:to-[#0d0e1a]',
    eyebrow: 'bg-indigo-500/10 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300',
    iconBadge: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300',
    check: 'text-indigo-600 dark:text-indigo-400',
    pillActive: 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
  },
  rose: {
    card: 'border-rose-200/70 bg-gradient-to-b from-rose-50/90 via-white to-slate-50/90 dark:border-rose-500/25 dark:from-[#26121a] dark:via-[#1c0f15] dark:to-[#130b0f]',
    eyebrow: 'bg-rose-500/10 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300',
    iconBadge: 'bg-rose-500/10 text-rose-600 dark:bg-rose-400/15 dark:text-rose-300',
    check: 'text-rose-600 dark:text-rose-400',
    pillActive: 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
  },
  violet: {
    card: 'border-violet-200/70 bg-gradient-to-b from-violet-50/90 via-white to-purple-50/40 dark:border-violet-500/20 dark:from-[#1d142b] dark:via-[#161021] dark:to-[#100c18]',
    eyebrow: 'bg-violet-500/10 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300',
    iconBadge: 'bg-violet-500/10 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300',
    check: 'text-violet-600 dark:text-violet-400',
    pillActive: 'border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300'
  }
}
