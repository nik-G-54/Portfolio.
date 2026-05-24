import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Bot, Check, Hash } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import SplashCursor from '../ui/SplashCursor'

gsap.registerPlugin(ScrollTrigger)

function StepBuild() {
  const skills = ['Next.js', 'React3Fiber', 'MongoDB', 'Express.js']
  return (
    <div className="glass-strong rounded-2xl p-6 w-[320px] sm:w-[360px]">
      <div className="text-xs font-mono text-db-cyan tracking-widest mb-4">API SCHEMAS</div>
      <div className="space-y-3">
        <div>
          <div className="text-[10px] font-mono text-gray-500 mb-1">ROUTER NAME</div>
          <div className="bg-black/40 border border-white/5 rounded-lg px-3 py-2 text-sm text-white font-mono">
            Nikhil's API Router<span className="inline-block w-[2px] h-3 bg-db-cyan ml-0.5 animate-pulse" />
          </div>
        </div>
        <div>
          <div className="text-[10px] font-mono text-gray-500 mb-1">RUNTIME ENVIRONMENT</div>
          <div className="bg-black/40 border border-white/5 rounded-lg px-3 py-2 text-sm text-white font-mono flex justify-between">
            Node.js v20 <span className="text-gray-500">▼</span>
          </div>
        </div>
        <div>
          <div className="text-[10px] font-mono text-gray-500 mb-2">MODULES</div>
          <div className="grid grid-cols-2 gap-1.5">
            {skills.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="flex items-center gap-1.5 bg-black/40 border border-db-cyan/20 rounded px-2 py-1"
              >
                <Check size={11} className="text-db-emerald" />
                <span className="text-[10px] font-mono text-gray-300 truncate">{s}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StepAssign({ active }: { active: boolean }) {
  const [stage, setStage] = useState<'queued' | 'running' | 'complete'>('queued')
  const [pct, setPct] = useState(0)
  useEffect(() => {
    if (!active) return
    let cancelled = false
    let intervalId: ReturnType<typeof setInterval>
    const stepTimeouts: ReturnType<typeof setTimeout>[] = []

    const runOnce = () => {
      if (cancelled) return
      setStage('queued')
      setPct(0)
      stepTimeouts.push(setTimeout(() => !cancelled && setStage('running'), 700))

      // Discrete steps instead of RAF — far cheaper & still smooth-looking
      let p = 0
      stepTimeouts.push(setTimeout(() => {
        intervalId = setInterval(() => {
          if (cancelled) { clearInterval(intervalId); return }
          p += 7
          setPct(Math.min(100, p))
          if (p >= 100) {
            clearInterval(intervalId)
            setStage('complete')
          }
        }, 100)
      }, 800))
    }

    runOnce()
    const loop = setInterval(runOnce, 9000)
    return () => {
      cancelled = true
      clearInterval(loop)
      clearInterval(intervalId)
      stepTimeouts.forEach(clearTimeout)
    }
  }, [active])
  const badge = {
    queued: { color: '#F59E0B', label: 'Queued' },
    running: { color: '#00F0FF', label: 'Running' },
    complete: { color: '#10B981', label: 'Complete' },
  }[stage]
  return (
    <div className="glass-strong rounded-2xl p-6 w-[320px] sm:w-[360px]">
      <div className="flex items-center justify-between mb-4">
        <div className="text-xs font-mono text-gray-500 tracking-widest">PIPELINE · #9821</div>
        <span
          className="text-[10px] font-mono px-2 py-0.5 rounded-full"
          style={{ background: `${badge.color}20`, color: badge.color, border: `1px solid ${badge.color}40` }}
        >
          {badge.label}
        </span>
      </div>
      <div className="text-white font-syne text-lg mb-1">Deploy Real-Time Canvas</div>
      <div className="text-xs text-gray-400 mb-5">Assigned to Vercel production server</div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full transition-[width] duration-100"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #00F0FF, #7C3AED)',
            boxShadow: '0 0 10px rgba(0,240,255,0.6)',
          }}
        />
      </div>
      <div className="text-[11px] font-mono text-gray-500 mt-2">{Math.round(pct)}% complete</div>
    </div>
  )
}

const EXEC_LINES = [
  '[00:01] Planning router checks...',
  '[00:03] connecting db: "MongoDB Atlas"',
  '[00:06] database connected [healthy]',
  '[00:09] API GET /api/v1/projects - 200 OK',
  '[00:12] LeetCode profile updated',
  '[00:14] vercel-deployment: successfully live ✓',
]

function StepExecute({ active }: { active: boolean }) {
  const [shown, setShown] = useState<string[]>([])
  useEffect(() => {
    if (!active) return
    let i = 0
    let resetT: ReturnType<typeof setTimeout>
    setShown([])
    const id = setInterval(() => {
      i++
      setShown(EXEC_LINES.slice(0, i))
      if (i >= EXEC_LINES.length) {
        clearInterval(id)
        resetT = setTimeout(() => { setShown([]); i = 0 }, 1800)
      }
    }, 700)
    return () => { clearInterval(id); clearTimeout(resetT) }
  }, [active])
  return (
    <div className="flex flex-col sm:flex-row gap-4 w-[320px] sm:w-[560px]">
      <div className="glass-strong rounded-2xl p-4 flex-1 min-h-[220px]">
        <div className="text-xs font-mono text-db-emerald tracking-widest mb-3">SERVER LOGS</div>
        <div className="font-mono text-[11px] space-y-1">
          {shown.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-gray-300"
            >
              {l}
            </motion.div>
          ))}
          <span className="inline-block w-1.5 h-3 bg-db-emerald animate-pulse" />
        </div>
      </div>
      <div className="glass-strong rounded-2xl p-4 flex-1 min-h-[220px]">
        <div className="flex items-center gap-2 mb-3">
          <Hash size={14} className="text-gray-400" />
          <span className="text-xs font-mono text-gray-400">#git-feed</span>
        </div>
        <motion.div
          key={shown.length}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: shown.length >= 6 ? 1 : 0, y: 0 }}
          className="bg-black/40 rounded-lg p-3 border border-white/5"
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-db-cyan to-db-violet flex items-center justify-center">
              <Bot size={11} className="text-black" />
            </div>
            <span className="text-xs font-semibold text-white">GitHub-Bot</span>
            <span className="text-[10px] text-gray-500">just now</span>
          </div>
          <div className="text-xs text-gray-300 leading-relaxed">
            ✓ New commit pushed to main by <span className="text-db-cyan">@nik-G-54</span>. 28 tests passed. Vercel build successful: react3fiber-nik-g-54.vercel.app
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const STEPS: { n: string; title: string; body: string; Visual: React.FC<{ active: boolean }> }[] = [
  { n: '01', title: 'Architect & Design', body: 'Data modeling, API planning, and choosing the perfect stack configuration for scalability.', Visual: () => <StepBuild /> },
  { n: '02', title: 'Build & Deploy', body: 'Writing clean code, establishing database pools, and hosting web products.', Visual: ({ active }) => <StepAssign active={active} /> },
  { n: '03', title: 'Verify & Maintain', body: 'Automating tests, debugging middleware routers, and monitoring logs.', Visual: ({ active }) => <StepExecute active={active} /> },
]

export default function HowItWorks() {
  const [inViewRef, inView] = useInView<HTMLElement>('300px')
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el
      ; (inViewRef as React.MutableRefObject<HTMLElement | null>).current = el
  }

  useEffect(() => {
    if (window.innerWidth < 768) return
    const ctx = gsap.context(() => {
      const track = trackRef.current
      const section = sectionRef.current
      if (!track || !section) return
      const distance = track.scrollWidth - window.innerWidth
      gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance + 100}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="workflow" ref={setRefs} className="relative bg-db-black overflow-hidden">
      {inView && <SplashCursor COLOR="#7c51a5" RAINBOW_MODE={false} />}
      <div className="px-6 pt-20 max-w-7xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="text-xs font-mono text-db-emerald tracking-[0.3em] uppercase mb-4">Process</div>
          <h2 className="font-syne font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            Three Steps. <span className="grad-text">High Reliability.</span>
          </h2>
        </motion.div>
      </div>

      <div className="overflow-x-auto md:overflow-hidden">
        <div ref={trackRef} className="flex gap-6 md:gap-12 px-6 md:px-20 py-10 md:py-16 w-max">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className="relative flex-shrink-0 w-[320px] sm:w-[420px] md:w-[640px] h-[520px] flex items-center justify-center"
            >
              {/* Big faded number */}
              <div
                className="absolute -left-2 top-2 font-syne font-extrabold text-white pointer-events-none select-none"
                style={{ fontSize: 'clamp(120px, 16vw, 200px)', opacity: 0.04, lineHeight: 1 }}
              >
                {s.n}
              </div>

              <div className="relative flex flex-col gap-6 z-10">
                <div>
                  <div className="text-xs font-mono text-db-cyan tracking-widest mb-2">STEP {s.n}</div>
                  <h3 className="font-syne font-bold text-3xl md:text-4xl text-white mb-2">{s.title}</h3>
                  <p className="text-gray-400 max-w-md text-sm md:text-base">{s.body}</p>
                </div>
                <s.Visual active={inView} />
              </div>

              {/* Connector */}
              {i < STEPS.length - 1 && (
                <svg
                  className="hidden md:block absolute right-[-44px] top-1/2 -translate-y-1/2 pointer-events-none"
                  width="48" height="120" viewBox="0 0 48 120" fill="none"
                >
                  <path
                    d="M 0 60 Q 24 0, 48 60"
                    stroke="url(#stepConn)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    fill="none"
                    opacity="0.5"
                  />
                  <defs>
                    <linearGradient id="stepConn" x1="0" x2="1">
                      <stop offset="0%" stopColor="#00F0FF" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                  </defs>
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
