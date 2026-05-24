import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Hash, MessageSquare, Mail, Send, Phone, Globe, Zap, Sparkles } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import TerminalDemo from '../terminal-demo'
import ColorBends from '../ui/ColorBends'
import { GlobalSpotlight, ParticleCard } from '../ui/MagicBento'

gsap.registerPlugin(ScrollTrigger)

const channels = [
  { Icon: Globe, name: 'Vercel', color: '#FFFFFF' },
  { Icon: Zap, name: 'Render', color: '#009639' },
  { Icon: Sparkles, name: 'Firebase', color: '#FFCA28' },
  { Icon: Hash, name: 'GitHub Actions', color: '#7C3AED' },
  { Icon: Send, name: 'Git & Deployment', color: '#F05032' },
]

const llms = ['Frontend UI', 'Backend APIs', '3D WebGL / R3F', 'Algorithms & DSA']
function WorkflowSVG() {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return
    const paths = svgRef.current.querySelectorAll<SVGPathElement>('path.flow')
    paths.forEach(p => {
      const len = p.getTotalLength()
      p.style.strokeDasharray = `${len}`
      p.style.strokeDashoffset = `${len}`
    })
    const ctx = gsap.context(() => {
      gsap.to('path.flow', {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: { trigger: svgRef.current, start: 'top 80%' },
      })
      gsap.fromTo(
        '.flow-node',
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.3,
          duration: 0.6,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: svgRef.current, start: 'top 80%' },
        },
      )
    }, svgRef)
    return () => ctx.revert()
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 600 160"
      className="w-full h-auto max-h-[180px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="flowGrad" x1="0" x2="1">
          <stop offset="0%" stopColor="#00F0FF" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <radialGradient id="nodeGrad">
          <stop offset="0%" stopColor="#00F0FF" />
          <stop offset="100%" stopColor="#7C3AED" />
        </radialGradient>
      </defs>

      {/* Flow paths */}
      <path className="flow" d="M 80 80 Q 150 30, 230 80" stroke="url(#flowGrad)" strokeWidth="2" />
      <path className="flow" d="M 270 80 Q 340 130, 410 80" stroke="url(#flowGrad)" strokeWidth="2" />
      <path className="flow" d="M 450 80 Q 510 30, 560 80" stroke="url(#flowGrad)" strokeWidth="2" />

      {/* Nodes */}
      {[
        { x: 60, label: 'Client / UI' },
        { x: 250, label: 'Framework' },
        { x: 430, label: 'REST / API' },
        { x: 560, label: 'DB / Cache' },
      ].map((n, i) => (
        <g key={i} className="flow-node">
          <circle cx={n.x} cy={80} r={20} fill="#0D1117" stroke="url(#nodeGrad)" strokeWidth="1.5" />
          <circle cx={n.x} cy={80} r={4} fill="url(#nodeGrad)" />
          <text x={n.x} y={130} textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="Space Mono, monospace">
            {n.label}
          </text>
        </g>
      ))}

      {/* Pulsing dots */}
      <circle className="flow-dot" cx="155" cy="55" r="3" fill="#00F0FF">
        <animateMotion dur="3s" repeatCount="indefinite" path="M 0 0 Q 70 -50, 150 0" />
      </circle>
      <circle className="flow-dot" cx="345" cy="105" r="3" fill="#7C3AED">
        <animateMotion dur="3s" repeatCount="indefinite" begin="1s" path="M 0 0 Q 70 50, 150 0" />
      </circle>
    </svg>
  )
}

function MultiChannelCard({ active }: { active: boolean }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setIdx(i => (i + 1) % channels.length), 2200)
    return () => clearInterval(id)
  }, [active])
  const Active = channels[idx]
  return (
    <div className="relative h-full flex flex-col">
      <div className="text-xs font-mono text-db-cyan tracking-widest mb-2">02 / CHANNELS</div>
      <h3 className="text-2xl font-syne font-bold text-white mb-1">Seamless Deploy</h3>
      <p className="text-sm text-gray-400 mb-6">Hosting & production environments</p>
      <div className="flex-1 flex items-center justify-center relative min-h-[140px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={Active.name}
            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotate: 15 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center gap-3"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center glass"
              style={{ boxShadow: `0 0 40px ${Active.color}55` }}
            >
              <Active.Icon size={28} style={{ color: Active.color }} />
            </div>
            <span className="font-mono text-xs text-gray-300">{Active.name}</span>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-1.5 justify-center mt-4">
        {channels.map((_, i) => (
          <span
            key={i}
            className={`h-1 rounded-full transition-all ${i === idx ? 'bg-db-cyan w-6' : 'bg-white/10 w-2'}`}
          />
        ))}
      </div>
    </div>
  )
}

function MultiModelCard({ active }: { active: boolean }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setIdx(i => (i + 1) % llms.length), 2000)
    return () => clearInterval(id)
  }, [active])
  return (
    <div className="relative h-full flex flex-col">
      <div className="text-xs font-mono text-db-violet tracking-widest mb-2">03 / SPECIALTIES</div>
      <h3 className="text-2xl font-syne font-bold text-white mb-1">Deep Focus</h3>
      <p className="text-sm text-gray-400 mb-6">Multi-dimensional developer competencies</p>
      <div className="flex-1 flex items-center justify-center min-h-[120px]">
        <div className="font-syne font-extrabold text-3xl md:text-4xl grad-text overflow-hidden text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={llms[idx]}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {llms[idx]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default function WhatWeDo() {
  const [sectionRef, inView] = useInView<HTMLElement>('300px')
  const gridRef = useRef<HTMLDivElement>(null)
  return (
    <section id="expertise" ref={sectionRef} className="relative py-28 px-6 bg-db-black overflow-hidden">
      {/* ColorBends Background */}
      <div className="absolute inset-0 z-0 mix-blend-screen opacity-70">
        <ColorBends
          colors={['#00F0FF', '#7C3AED', '#10B981']}
          rotation={90}
          speed={0.15}
          scale={1.2}
          frequency={1.2}
          warpStrength={1.2}
          mouseInfluence={1}
          noise={0.1}
          parallax={0.2}
          iterations={2}
          intensity={1}
          bandWidth={5}
          transparent={true}
        />
      </div>
      {/* Top and Bottom gradient fade to blend the section smoothly */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-db-black via-transparent to-db-black pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 w-full bento-section" ref={gridRef}>
        <GlobalSpotlight 
           gridRef={gridRef}
           spotlightRadius={300}
           glowColor="132, 0, 255"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-db-cyan tracking-[0.3em] uppercase mb-4">Architecture</div>
          <h2 className="font-syne font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            Robust Design. <br />
            <span className="grad-text">Performant Systems.</span>
          </h2>
        </motion.div>

        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gridAutoRows: 'minmax(280px, auto)',
          }}
        >
          {/* Card A — Workflow (spans 2 cols, row 1) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-3 md:col-span-2"
          >
            <ParticleCard
              className="h-full glass rounded-2xl hover:glow-cyan transition-shadow magic-bento-card magic-bento-card--border-glow"
              style={{
                background: 'linear-gradient(180deg, rgba(0,240,255,0.06) 0%, rgba(255,255,255,0.02) 60%)',
                border: '1px solid rgba(255,255,255,0.06)',
                '--glow-rgb': '0, 240, 255',
                padding: '1.5rem',
                minHeight: 'auto',
                aspectRatio: 'auto',
              } as any}
              disableAnimations={false}
              particleCount={12}
              glowColor="0, 240, 255"
              enableTilt={true}
              clickEffect={true}
              enableMagnetism={true}
            >
              <div className="text-xs font-mono text-db-cyan tracking-widest mb-2">01 / PIPELINE</div>
              <h3 className="text-2xl md:text-3xl font-syne font-bold text-white mb-4">MERN Stack flow</h3>
              <p className="text-sm text-gray-400 mb-6 max-w-md">
                From component rendering to secure API integrations and schema-based database storage.
              </p>
              <div className="mt-2"><WorkflowSVG /></div>
            </ParticleCard>
          </motion.div>

          {/* Card B — Multi-channel (col 3) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="col-span-3 md:col-span-1"
          >
            <ParticleCard
              className="h-full glass rounded-2xl hover:glow-violet transition-shadow magic-bento-card magic-bento-card--border-glow"
              style={{
                 '--glow-rgb': '124, 58, 237',
                 padding: '1.5rem',
                 minHeight: 'auto',
                 aspectRatio: 'auto',
                 backgroundColor: 'transparent',
              } as any}
              disableAnimations={false}
              particleCount={12}
              glowColor="124, 58, 237"
              enableTilt={true}
              clickEffect={true}
              enableMagnetism={true}
            >
              <MultiChannelCard active={inView} />
            </ParticleCard>
          </motion.div>

          {/* Card C — Multi-model (col 1, row 2) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="col-span-3 md:col-span-1"
          >
            <ParticleCard
              className="h-full glass rounded-2xl hover:glow-violet transition-shadow magic-bento-card magic-bento-card--border-glow"
              style={{
                 '--glow-rgb': '124, 58, 237',
                 padding: '1.5rem',
                 minHeight: 'auto',
                 aspectRatio: 'auto',
                 backgroundColor: 'transparent',
              } as any}
              disableAnimations={false}
              particleCount={12}
              glowColor="124, 58, 237"
              enableTilt={true}
              clickEffect={true}
              enableMagnetism={true}
            >
              <MultiModelCard active={inView} />
            </ParticleCard>
          </motion.div>

          {/* Card D — Terminal (spans 2 cols, row 2) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-3 md:col-span-2"
          >
            <ParticleCard
              className="h-full glass rounded-2xl hover:glow-emerald transition-shadow overflow-hidden flex flex-col justify-center magic-bento-card magic-bento-card--border-glow"
              style={{
                 '--glow-rgb': '16, 185, 129',
                 padding: '1.5rem',
                 minHeight: 'auto',
                 aspectRatio: 'auto',
                 backgroundColor: 'transparent',
              } as any}
              disableAnimations={false}
              particleCount={12}
              glowColor="16, 185, 129"
              enableTilt={true}
              clickEffect={true}
              enableMagnetism={true}
            >
              <div className="text-xs font-mono text-db-emerald tracking-widest mb-2 z-10 relative">04 / TESTING</div>
              <h3 className="text-2xl font-syne font-bold text-white mb-4 z-10 relative">Automated Build Sandbox</h3>
              <div className="-m-6 origin-top pl-4 md:pl-0 sm:scale-100">
                 <TerminalDemo />
              </div>
            </ParticleCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
