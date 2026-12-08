import Head from 'next/head'
import React, { ReactNode } from 'react'

import { cn } from '~/utils/cn'

type LayoutProps = {
  metaTitle?: string
  className?: string
  children: ReactNode
}

const Layout = ({ metaTitle, className, children }: LayoutProps): JSX.Element => {
  return (
    <div
      className={cn(
        'overflow-x-clip bg-white transition-colors duration-700 dark:bg-slate-900',
        className
      )}
    >
      <Head>
        <title>{(metaTitle as string) ?? 'Joshua Galit'}</title>
        <link rel="icon" href="/logo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="I'm Josh, residing in the province of Bato, Leyte. With 2 years of freelancing experience in video editing and 1.4 years of full-time work as a web developer at Sun Asterisk Philippines, I possess expertise in Fullstack application development, web design, and video editing. I excel at working under pressure, am highly adaptable in various situations, and demonstrate flexibility in my job. Consider hiring me for your needs!"
        />
      </Head>
      <main>{children}</main>
    </div>
  )
}

export default Layout
