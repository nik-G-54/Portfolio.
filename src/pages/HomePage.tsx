import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HomeNav from '../components/home/HomeNav'
import HeroSection from '../components/home/HeroSection'
import IntegrationsTicker from '../components/home/IntegrationsTicker'
import WhatWeDo from '../components/home/WhatWeDo'
import SkillsGrid from '../components/home/SkillsGrid'
import HowItWorks from '../components/home/HowItWorks'
import UseCases from '../components/home/UseCases'
import LiveDemo from '../components/home/LiveDemo'
import Testimonials from '../components/home/Testimonials'
import GithubAnalytics from '../components/home/GithubAnalytics'
import AboutContact from '../components/home/AboutContact'
import HomeFooter from '../components/home/HomeFooter'
gsap.registerPlugin(ScrollTrigger)

export default function HomePage() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    // Expose lenis instance globally for scroll boundary resizes
    ;(window as any).lenis = lenis

    // Sync GSAP ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update)

    // Run Lenis within GSAP's ticker to prevent frame tearing/vibration
    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    
    // Disable lag smoothing to prevent physics jumps
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  const handleScroll = (id: string) => {
    const lenis = (window as any).lenis
    if (lenis) {
      lenis.scrollTo(id, { duration: 1.2 })
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen text-white relative">
      <div className="relative z-10">
        <HomeNav onScrollTo={handleScroll} />
        <main>
          <HeroSection />
          <IntegrationsTicker />
          <WhatWeDo />
          <SkillsGrid />
          <HowItWorks />
          <UseCases />
          <LiveDemo />
          <Testimonials />
          <GithubAnalytics />
          <AboutContact />
        </main>
        <HomeFooter />
      </div>
    </div>
  )
}
