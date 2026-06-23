import Image from 'next/image'
import { Play } from 'lucide-react'
import React, { useState } from 'react'
import ModalVideo from 'react-modal-video'

import { SectionTitle } from '~/components/molecules/section-title'

export default function AboutSection(): JSX.Element {
  const [isOpen, setOpen] = useState<boolean>(false)

  const handleOpenVideo = (): void => {
    setOpen(!isOpen)
  }

  return (
    <section id="about" className="section">
      <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
        <div className="relative flex items-center justify-center" data-aos="fade-up">
          <Image
            src="/images/about/2.webp"
            width={390}
            height={390}
            className="rounded-lg"
            priority
            alt=""
          />
          {/* play btn */}
          <div
            role="button"
            onClick={handleOpenVideo}
            className="absolute cursor-pointer rounded-full bg-blue-500 p-7 text-6xl transition hover:scale-110 lg:text-[120px]"
          >
            <Play className="h-8 w-8 stroke-none" fill="#fff" absoluteStrokeWidth />
          </div>
        </div>
        <div>
          <div data-aos="fade-down" data-aos-delay="500">
            <span className="sub-title">About</span>
            <SectionTitle title="Who Am I" />
          </div>
          <div className="mt-4" data-aos="fade-down" data-aos-delay="700">
            <p className="section-p leading-relaxed">
              I&apos;m Josh, an <strong>AI-Directed Engineer</strong> with over 7 years of hands-on
              experience architecting high-performance systems. I can develop fullstack web, mobile
              apps, and desktop applications. My expertise spans backend API design, database
              optimization, and cloud operations.
              <br />
              <br />
              With a business-focused startup mindset, I manage end-to-end task integration and
              technical growth strategies like search engine optimization (SEO) research and
              implementation. If you are looking for an adaptive, full-stack developer who can
              bridge technical engineering with business growth, let&apos;s build together!
            </p>
          </div>
        </div>
      </div>

      <ModalVideo
        channel="youtube"
        isOpen={isOpen}
        videoId="uZdv-TtiMkg"
        onClose={handleOpenVideo}
      />
    </section>
  )
}
