import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Sun, MessageCircle, CalendarCheck } from 'lucide-react'

type Case = {
  Icon: typeof TrendingUp
  title: string
  desc: string
  skills: string[]
  accent: string
}

const CASES: Case[] = [
  {
    Icon: TrendingUp,
    title: 'lastProject',
    desc: 'Comprehensive MERN stack web application built with Next.js, Node.js, Express, MongoDB, and Redis.',
    skills: ['Next.js', 'Express.js', 'MongoDB', 'Redis'],
    accent: '#00F0FF',
  },
  {
    Icon: Sun,
    title: 'React3Fiber Showcase',
    desc: 'Immersive, interactive 3D WebGL user interfaces built with React Three Fiber, Three.js, and custom shaders.',
    skills: ['React3Fiber', 'Three.js', 'Framer Motion', 'WebGL'],
    accent: '#7C3AED',
  },
  {
    Icon: MessageCircle,
    title: 'lastProject API',
    desc: 'API infrastructure with REST gateways, route authentication filters, and robust cache pooling.',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'Postman'],
    accent: '#10B981',
  },
  {
    Icon: CalendarCheck,
    title: '3D UI Canvas',
    desc: 'Interactive 3D landing elements, mouse cursors tracking, dynamic mesh rotations, and ambient lighting.',
    skills: ['React3Fiber', 'GSAP', 'TailwindCSS', 'CSS Bends'],
    accent: '#F59E0B',
  },
]

function CaseCard({ c }: { c: Case }) {
  return (
    <div
      className="glass card-3d rounded-2xl p-6 w-[340px] sm:w-[380px] flex-shrink-0 relative overflow-hidden"
      style={{ boxShadow: `0 0 40px ${c.accent}11 inset` }}
    >
      {/* Top gradient border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)` }}
      />
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `${c.accent}15`,
            color: c.accent,
            filter: `drop-shadow(0 0 10px ${c.accent}55)`,
          }}
        >
          <c.Icon size={22} />
        </div>
        <div className="flex items-center gap-1.5 glass rounded-full px-2.5 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-db-emerald animate-glow-pulse" />
          <span className="text-[10px] font-mono text-gray-300">Live</span>
        </div>
      </div>
      <h3 className="font-syne font-bold text-xl text-white mb-2">{c.title}</h3>
      <p className="text-sm text-gray-400 leading-relaxed mb-5 min-h-[64px]">{c.desc}</p>
      <div className="flex flex-wrap gap-1.5">
        {c.skills.map(s => (
          <span
            key={s}
            className="text-[10px] font-mono text-gray-300 bg-white/5 border border-white/5 rounded px-2 py-0.5"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function UseCases() {
  const [paused, setPaused] = useState(false)

  return (
    <section id="projects" className="relative py-28 px-0 bg-db-black overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14 px-6"
      >
        <div className="text-xs font-mono text-db-amber tracking-[0.3em] uppercase mb-4">Portfolio</div>
        <h2 className="font-syne font-extrabold text-4xl md:text-5xl lg:text-6xl text-white">
          Featured <span className="grad-text">Repositories</span>
        </h2>
      </motion.div>

      <div
        className="overflow-hidden mask-fade-x"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="ticker-wrap animate-ticker"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {[...CASES, ...CASES, ...CASES].map((c, i) => (
            <CaseCard key={`${c.title}-${i}`} c={c} />
          ))}
        </div>
      </div>
    </section>
  )
}
