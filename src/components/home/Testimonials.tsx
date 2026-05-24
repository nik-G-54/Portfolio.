import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useInView } from '../../hooks/useInView'

const TESTIMONIALS = [
  {
    quote: "Nikhil delivered our core product inventory dashboards in record time. The code structure is incredibly modular, performant, and clean.",
    name: 'Sarah K.',
    role: 'Head of Product, MERN ScaleUp',
    accent: '#00F0FF',
  },
  {
    quote: "Nikhil's understanding of state management (Redux Toolkit) and asynchronous hooks is excellent. A reliable dev who integrates into fast teams instantly.",
    name: 'Dev Team',
    role: 'FinTech Startup',
    accent: '#7C3AED',
  },
  {
    quote: "The Three.js and React Three Fiber environments Nikhil builds are absolutely breathtaking. High-performance shaders and perfect responsiveness.",
    name: 'Marcus T.',
    role: 'CTO, 3D Web Canvas',
    accent: '#10B981',
  },
  {
    quote: "Nikhil's API designs are robust and highly performant. He solved multiple database connection queries and established efficient caching structures.",
    name: 'Priya M.',
    role: 'Engineering Lead, SaaS Platform',
    accent: '#F59E0B',
  },
  {
    quote: "Outstanding contribution to our open-source codebase. Nikhil writes excellent tests, maintains rigorous documentation, and delivers ahead of schedule.",
    name: 'Ananya S.',
    role: 'Open Source Lead',
    accent: '#00F0FF',
  },
  {
    quote: "Excellent understanding of data structures, algorithms, and logical problem-solving. Nikhil approaches code with a highly analytical mind.",
    name: 'James R.',
    role: 'Lead Architect',
    accent: '#7C3AED',
  },
]

export default function Testimonials() {
  const [sectionRef, inView] = useInView<HTMLElement>('200px')
  const [active, setActive] = useState(0)
  const total = TESTIMONIALS.length
  const angle = 360 / total

  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => setActive(a => (a + 1) % total), 4500)
    return () => clearInterval(id)
  }, [total, inView])

  const rotate = -angle * active

  return (
    <section ref={sectionRef} className="relative py-28 px-6 bg-db-black border-t border-white/5 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="text-xs font-mono text-db-emerald tracking-[0.3em] uppercase mb-4">Recommendations</div>
        <h2 className="font-syne font-extrabold text-4xl md:text-5xl text-white">
          What Teams & Leads <br /><span className="grad-text">Say About Nikhil</span>
        </h2>
      </motion.div>

      <div className="relative max-w-5xl mx-auto">
        <div className="carousel-3d">
          <div
            className="carousel-3d-track"
            style={{ transform: `translateZ(-360px) rotateY(${rotate}deg)` }}
          >
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="carousel-3d-card"
                style={{
                  transform: `rotateY(${angle * i}deg) translateZ(360px)`,
                  opacity: i === active ? 1 : 0.4,
                  transition: 'opacity 0.6s ease',
                }}
              >
                <div
                  className="glass rounded-2xl p-6 h-full flex flex-col justify-between"
                  style={{
                    boxShadow: i === active ? `0 0 50px ${t.accent}33` : 'none',
                    borderColor: i === active ? `${t.accent}44` : undefined,
                  }}
                >
                  <Quote size={28} style={{ color: t.accent }} className="opacity-70" />
                  <p className="text-sm md:text-base text-gray-200 leading-relaxed my-4">
                    "{t.quote}"
                  </p>
                  <div>
                    <div className="text-sm font-syne font-bold text-white">{t.name}</div>
                    <div className="text-xs text-gray-500 font-mono">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <button
            onClick={() => setActive(a => (a - 1 + total) % total)}
            className="btn-ghost w-10 h-10 rounded-full flex items-center justify-center"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all ${i === active ? 'bg-db-cyan w-8' : 'bg-white/15 w-2 hover:bg-white/30'}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => setActive(a => (a + 1) % total)}
            className="btn-ghost w-10 h-10 rounded-full flex items-center justify-center"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
