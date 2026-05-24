import { useEffect, useRef, useState } from 'react'
import { Tag } from '../ui/vapour-text-effect'
import VaporizeTextCycle from '../ui/vapour-text-effect'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { Play, Sparkles, ArrowRight } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import Orb from '../ui/Orb'

const stats = [
  { dot: '#00F0FF', label: 'India 🇮🇳' },
  { dot: '#7C3AED', label: 'Open Source' },
  { dot: '#10B981', label: 'LeetCode CP' },
  { dot: '#F59E0B', label: 'MERN & 3D Web' },
]

export default function HeroSection() {
  const [showArrow, setShowArrow] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowArrow(window.scrollY < 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">
      {/* Orb Background */}
      <div className="absolute inset-0 z-0">
        <Orb
          hoverIntensity={3.5}
          rotateOnHover={true}
          hue={0}
          forceHoverState={false}
          backgroundColor="#030712"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-24 md:pt-44 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8 group"
        >
          <Sparkles size={14} className="text-db-cyan animate-glow-pulse" />
          <span className="text-xs font-mono text-gray-300 tracking-wide">
            Next.js · React3Fiber · Node.js · MongoDB
          </span>
        </motion.div>

        {/* Headline with Vaporize Effect */}
        <div className="w-full h-24 sm:h-32 md:h-40 lg:h-56 -mt-4 mb-4 select-none">
          <VaporizeTextCycle
            texts={["Nikhil", "Full Stack Dev", "React3Fiber", "Open Source Builder"]}
            font={{
              fontFamily: 'sans-serif',
              fontSize: isMobile ? "44px" : "86px",
              fontWeight: 800,
            }}
            color="rgb(255, 255, 255)"
            spread={1.5}
            density={3.5}
            animation={{
              vaporizeDuration: 1.2,
              fadeInDuration: 0.4,
              waitDuration: 1.2,
            }}
            direction="left-to-right"
            alignment="center"
            tag={Tag.H1}
          />
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-7 max-w-2xl text-base sm:text-lg text-gray-400 font-sans leading-relaxed"
        >
          I design and build high-performance web applications, crafting 3D interactive
          user interfaces using React Three Fiber, and solving complex DSA algorithms on LeetCode.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#projects"
            className="shimmer-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base"
          >
            Explore Projects <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base"
          >
            Let's Connect
          </a>
        </motion.div>

        {/* Stat pills */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            show: { transition: { staggerChildren: 0.08, delayChildren: 1.7 } },
          }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {stats.map(s => (
            <motion.div
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0 },
              }}
              className="glass rounded-full pl-3 pr-4 py-1.5 inline-flex items-center gap-2"
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: s.dot, boxShadow: `0 0 8px ${s.dot}` }}
              />
              <span className="text-[11px] sm:text-xs font-mono text-gray-300">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showArrow ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="text-gray-500 text-xl"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  )
}
