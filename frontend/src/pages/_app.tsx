import Aos from 'aos'
import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import type { AppProps } from 'next/app'
import { Toaster } from 'react-hot-toast'

import '~/styles/video.scss'
import '~/styles/globals.css'

import { openSans } from '~/utils/font'
import { ThemeProvider } from '~/components/templates/theme-provider'

export default function MyApp({ Component, pageProps }: AppProps): JSX.Element {
  const router = useRouter()

  useEffect(() => {
    Aos.init({
      duration: 1800,
      offset: 0,
      once: true
    })
  }, [])

  useEffect(() => {
    const handleRouteChange = (): void => {
      Aos.refresh()
    }

    router.events.on('routeChangeComplete', handleRouteChange)

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  return (
    <div className={openSans.className}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <Toaster position="bottom-center" />
        <Component {...pageProps} />
      </ThemeProvider>
    </div>
  )
}
