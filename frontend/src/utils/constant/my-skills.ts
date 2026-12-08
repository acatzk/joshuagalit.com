export type Skill = {
  title: string
  image: string
  delay: number
}

export type SkillIconKey =
  | 'shield'
  | 'network'
  | 'terminal'
  | 'lock'
  | 'bug'
  | 'wifi'
  | 'key'
  | 'cpu'
  | 'monitor'
  | 'smartphone'
  | 'layers'
  | 'database'
  | 'globe'
  | 'server'

export type StackSkill = {
  title: string
  image?: string
  icon?: SkillIconKey
}

export type SkillCategoryAccent = 'sky' | 'orange' | 'emerald' | 'indigo' | 'rose' | 'violet'

export type SkillCategory = {
  id: string
  eyebrow: string
  title: string
  description: string
  windowLabel: string
  accent: SkillCategoryAccent
  skills: StackSkill[]
  highlights: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'web',
    eyebrow: 'WEB STACK',
    title: 'Full-Stack Web Engineering',
    description:
      'Building fast, SEO-driven web applications, modern App Router platforms, and responsive design systems built for scale.',
    windowLabel: 'joshuagalit.com/stack/web',
    accent: 'sky',
    skills: [
      { title: 'React', image: '/images/my-skills/react.png' },
      { title: 'Next.js', image: '/images/my-skills/nextjs.png' },
      { title: 'TypeScript', image: '/images/my-skills/typescript.png' },
      { title: 'Tailwind CSS', image: '/images/my-skills/tailwindcss.png' },
      { title: 'GraphQL', image: '/images/my-skills/graphql.png' },
      { title: 'tRPC', image: '/images/my-skills/trpc.png' },
      { title: 'Strapi CMS', image: '/images/my-skills/strapi.svg' },
      { title: 'SEO', image: '/images/my-skills/seo.svg' }
    ],
    highlights: ['SSR & App Router', 'Technical SEO & Core Web Vitals', 'Design Systems']
  },
  {
    id: 'mobile',
    eyebrow: 'MOBILE STACK',
    title: 'Cross-Platform Mobile Apps',
    description:
      'Shipping production Flutter apps with clean architecture, smooth video streaming, push notifications, and in-app monetization.',
    windowLabel: 'filipino-reels/mobile',
    accent: 'orange',
    skills: [
      { title: 'Flutter', image: '/images/my-skills/flutter.svg' },
      { title: 'Dart', image: '/images/my-skills/dart.svg' },
      { title: 'Firebase / FCM', image: '/images/my-skills/firebase.png' },
      { title: 'GetX State', icon: 'layers' },
      { title: 'Cloudflare R2', image: '/images/my-skills/cloudflare.svg' },
      { title: 'Google Play', icon: 'smartphone' },
      { title: 'RevenueCat', icon: 'key' },
      { title: 'AdMob & PayMongo', icon: 'globe' }
    ],
    highlights: ['Android & iOS Delivery', 'Video Caching & Streaming', 'In-App Billing & Ads']
  },
  {
    id: 'backend',
    eyebrow: 'BACKEND & CLOUD',
    title: 'Edge APIs, Databases & DevOps',
    description:
      'Architecting resilient REST and GraphQL APIs, type-safe SQL schemas, and globally distributed edge infrastructure.',
    windowLabel: 'api.filipino-reels.org',
    accent: 'emerald',
    skills: [
      { title: 'Node.js', image: '/images/my-skills/nodejs.png' },
      { title: 'Hono API', image: '/images/my-skills/hono.svg' },
      { title: 'NestJS', image: '/images/my-skills/nestjs.png' },
      { title: 'Laravel', image: '/images/my-skills/laravel.png' },
      { title: 'C# / .NET', image: '/images/my-skills/c-sharp.png' },
      { title: 'Ruby on Rails', image: '/images/my-skills/ruby-on-rails.png' },
      { title: 'PostgreSQL', image: '/images/my-skills/postgresql.svg' },
      { title: 'MySQL', image: '/images/my-skills/mysql.png' },
      { title: 'Drizzle ORM', image: '/images/my-skills/drizzle.svg' },
      { title: 'Prisma', image: '/images/my-skills/prisma.png' },
      { title: 'Hasura', image: '/images/my-skills/hasura.png' },
      { title: 'Convex', image: '/images/my-skills/convex.png' },
      { title: 'Cloudflare', image: '/images/my-skills/cloudflare.svg' },
      { title: 'AWS', image: '/images/my-skills/aws.png' },
      { title: 'Docker', image: '/images/my-skills/docker.png' },
      { title: 'Git & GitHub', image: '/images/my-skills/github.png' }
    ],
    highlights: ['Cloudflare Workers & AWS', 'Database Optimization', 'Docker & CI/CD']
  },
  {
    id: 'desktop',
    eyebrow: 'DESKTOP & SYSTEMS',
    title: 'Desktop Applications & Tooling',
    description:
      'Engineering responsive desktop software, internal management systems, and cross-platform native utilities.',
    windowLabel: 'desktop://native-apps',
    accent: 'indigo',
    skills: [
      { title: 'C# / .NET', image: '/images/my-skills/c-sharp.png' },
      { title: 'Flutter Desktop', image: '/images/my-skills/flutter.svg' },
      { title: 'Python', image: '/images/my-skills/python.svg' },
      { title: 'VB.NET', icon: 'monitor' },
      { title: 'MySQL', image: '/images/my-skills/mysql.png' },
      { title: 'Linux CLI', icon: 'terminal' },
      { title: 'Git', image: '/images/my-skills/git.png' },
      { title: 'System Architecture', icon: 'cpu' }
    ],
    highlights: ['Windows & Linux Builds', 'Local DB & Reporting', 'Hardware & OS Support']
  },
  {
    id: 'cybersecurity',
    eyebrow: 'CYBERSECURITY',
    title: 'Networking & Security Engineering',
    description:
      'Hands-on foundation in network infrastructure, protocol analysis, ethical penetration testing, and securing production APIs.',
    windowLabel: 'sec@joshua:~#',
    accent: 'rose',
    skills: [
      { title: 'Networking', icon: 'network' },
      { title: 'CCNA', icon: 'wifi' },
      { title: 'Penetration Testing', icon: 'bug' },
      { title: 'Linux', icon: 'terminal' },
      { title: 'TCP / UDP', icon: 'server' },
      { title: 'Cryptography', icon: 'lock' },
      { title: 'OWASP Top 10', icon: 'shield' },
      { title: 'Bot & API Defense', icon: 'key' }
    ],
    highlights: ['CCNA & Packet Analysis', 'Vulnerability Assessment', 'Encryption & Hardening']
  },
  {
    id: 'ai-creative',
    eyebrow: 'AI & CREATIVE',
    title: 'AI-Directed Engineering & Media',
    description:
      'Accelerating product velocity with frontier AI models while crafting high-craft UX/UI designs and engaging video content.',
    windowLabel: 'ai-directed://studio',
    accent: 'violet',
    skills: [
      { title: 'OpenAI', image: '/images/my-skills/openai.svg' },
      { title: 'Claude AI', image: '/images/my-skills/claude.svg' },
      { title: 'Gemini AI', image: '/images/my-skills/gemini.svg' },
      { title: 'Figma', image: '/images/my-skills/figma.png' },
      { title: 'Premiere Pro', image: '/images/my-skills/premiere-pro.png' },
      { title: 'Photoshop', image: '/images/my-skills/photoshop.png' }
    ],
    highlights: ['AI-Directed Workflows', 'End-to-End Figma UX/UI', 'Video & Visual Production']
  }
]

export const myskills: Skill[] = [
  {
    title: 'React',
    image: '/images/my-skills/react.png',
    delay: 400
  },
  {
    title: 'TypeScript',
    image: '/images/my-skills/typescript.png',
    delay: 450
  },
  {
    title: 'NextJS',
    image: '/images/my-skills/nextjs.png',
    delay: 500
  },
  {
    title: 'Tailwindcss',
    image: '/images/my-skills/tailwindcss.png',
    delay: 550
  },
  {
    title: 'GraphQL',
    image: '/images/my-skills/graphql.png',
    delay: 600
  },
  {
    title: 'NestJS',
    image: '/images/my-skills/nestjs.png',
    delay: 650
  },
  {
    title: 'Laravel',
    image: '/images/my-skills/laravel.png',
    delay: 700
  },
  {
    title: 'CSharp',
    image: '/images/my-skills/c-sharp.png',
    delay: 750
  },
  {
    title: 'Nodejs',
    image: '/images/my-skills/nodejs.png',
    delay: 800
  },
  {
    title: 'Ruby on rails',
    image: '/images/my-skills/ruby-on-rails.png',
    delay: 850
  },
  {
    title: 'Git',
    image: '/images/my-skills/git.png',
    delay: 900
  },
  {
    title: 'AWS',
    image: '/images/my-skills/aws.png',
    delay: 950
  },
  {
    title: 'Docker',
    image: '/images/my-skills/docker.png',
    delay: 1000
  },
  {
    title: 'MySQL',
    image: '/images/my-skills/mysql.png',
    delay: 1050
  },
  {
    title: 'GitHub',
    image: '/images/my-skills/github.png',
    delay: 1100
  },
  {
    title: 'Convex',
    image: '/images/my-skills/convex.png',
    delay: 1150
  },
  {
    title: 'Prisma',
    image: '/images/my-skills/prisma.png',
    delay: 1200
  },
  {
    title: 'Hasura',
    image: '/images/my-skills/hasura.png',
    delay: 1250
  },
  {
    title: 'Firebase',
    image: '/images/my-skills/firebase.png',
    delay: 1300
  },
  {
    title: 'tRPC',
    image: '/images/my-skills/trpc.png',
    delay: 1350
  },
  {
    title: 'Figma',
    image: '/images/my-skills/figma.png',
    delay: 1400
  },
  {
    title: 'Premiere Pro',
    image: '/images/my-skills/premiere-pro.png',
    delay: 1450
  },
  {
    title: 'Photoshop',
    image: '/images/my-skills/photoshop.png',
    delay: 1500
  },
  {
    title: 'Python',
    image: '/images/my-skills/python.svg',
    delay: 1550
  },
  {
    title: 'PostgreSQL',
    image: '/images/my-skills/postgresql.svg',
    delay: 1600
  },
  {
    title: 'Strapi (CMS)',
    image: '/images/my-skills/strapi.svg',
    delay: 1650
  },
  {
    title: 'SEO',
    image: '/images/my-skills/seo.svg',
    delay: 1700
  },
  {
    title: 'OpenAI',
    image: '/images/my-skills/openai.svg',
    delay: 1750
  },
  {
    title: 'Claude AI',
    image: '/images/my-skills/claude.svg',
    delay: 1800
  },
  {
    title: 'Gemini AI',
    image: '/images/my-skills/gemini.svg',
    delay: 1850
  },
  {
    title: 'Cloudflare',
    image: '/images/my-skills/cloudflare.svg',
    delay: 1900
  },
  {
    title: 'Hono API',
    image: '/images/my-skills/hono.svg',
    delay: 1950
  },
  {
    title: 'Drizzle',
    image: '/images/my-skills/drizzle.svg',
    delay: 2000
  },
  {
    title: 'Flutter',
    image: '/images/my-skills/flutter.svg',
    delay: 2050
  },
  {
    title: 'Dart',
    image: '/images/my-skills/dart.svg',
    delay: 2100
  }
]
