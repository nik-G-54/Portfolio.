import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Loader2, ArrowRight } from 'lucide-react'

const GOALS = {
  'lastProject': [
    '▶ Initializing deployment flow...',
    '✓ Checking system credentials...',
    '✓ Connected to MongoDB Atlas database',
    '[00:01] Building serverless API middleware...',
    '[00:03] Optimizing dependencies...',
    '[00:05] Running endpoint router checks...',
    '[00:08] Server routes compiled ✓',
    '[00:10] GET /api/v1/projects -> 200 OK (15ms)',
    '✓ System deployed successfully!',
  ],
  'React3Fiber Showcase': [
    '▶ Initializing deployment flow...',
    '✓ Canvas resources loaded: WebGL Canvas',
    '✓ Three.js assets initialized',
    '[00:01] Pre-rendering static shapes...',
    '[00:03] Compiling WebGL pixel shaders...',
    '[00:05] Optimizing dynamic meshes...',
    '[00:07] Bundling assets via Vite ✓',
    '✓ System deployed successfully!',
  ],
  'Algorithms & DSA Sandbox': [
    '▶ Initializing compiler checks...',
    '✓ 28 DSA test structures parsed',
    '✓ Connection to MySQL established',
    '[00:01] Initiating Jest test runners...',
    '[00:03] Running Binary Tree validations...',
    '[00:05] Resolving sorting complexities...',
    '[00:07] All test assertions passing ✓',
    '✓ Code validation completed. Zero errors!',
  ],
} as const

type GoalKey = keyof typeof GOALS

export default function LiveDemo() {
  const [name, setName] = useState('React3Fiber')
  const [goal, setGoal] = useState<GoalKey>('React3Fiber Showcase')
  const [model, setModel] = useState('Vercel')
  const [channel, setChannel] = useState('MongoDB Atlas')
  const [running, setRunning] = useState(false)
  const [logs, setLogs] = useState<string[]>([])
  const [done, setDone] = useState(false)

  const deploy = () => {
    setRunning(true)
    setLogs([])
    setDone(false)
    const lines = GOALS[goal].map(l =>
      l.replace('▶ Initializing deployment flow...', `▶ Initializing pipeline for "${name}"...`)
       .replace('▶ Initializing compiler checks...', `▶ Initializing compiler for "${name}"...`)
    )
    let i = 0
    const tick = () => {
      i++
      setLogs(lines.slice(0, i))
      if (i < lines.length) setTimeout(tick, 700 + Math.random() * 400)
      else { setRunning(false); setDone(true) }
    }
    setTimeout(tick, 400)
  }

  return (
    <section id="demo" className="relative py-28 px-6 bg-db-black overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(0,240,255,0.06) 0%, transparent 60%)',
        }}
      />
      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="text-xs font-mono text-db-cyan tracking-[0.3em] uppercase mb-4">Pipeline</div>
          <h2 className="font-syne font-extrabold text-4xl md:text-5xl text-white leading-tight">
            Live Pipeline <span className="grad-text">Simulator</span>
          </h2>
          <p className="text-gray-400 mt-4">Trigger a live simulated production compile, database connect, and mock server validation.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-6 md:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Field label="Repository Name">
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                disabled={running}
                className="w-full bg-black/40 border border-white/5 rounded-lg px-3 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-db-cyan/60 transition-colors"
              />
            </Field>
            <Field label="Select Target Project">
              <Select value={goal} onChange={v => setGoal(v as GoalKey)} options={Object.keys(GOALS)} disabled={running} />
            </Field>
            <Field label="Hosting Target">
              <Select value={model} onChange={setModel} options={['Vercel', 'Render', 'Firebase Hosting']} disabled={running} />
            </Field>
            <Field label="Database Connector">
              <Select value={channel} onChange={setChannel} options={['MongoDB Atlas', 'MySQL Database', 'Redis Cache', 'No Database']} disabled={running} />
            </Field>
          </div>

          <button
            onClick={deploy}
            disabled={running}
            className="shimmer-btn rounded-full px-6 py-3 inline-flex items-center gap-2 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {running ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Deploying...
              </>
            ) : (
              <>
                <Play size={14} className="fill-current" /> Trigger Pipeline
              </>
            )}
          </button>

          <AnimatePresence>
            {(logs.length > 0 || running) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-6 overflow-hidden"
              >
                <div className="bg-black/70 border border-white/5 rounded-xl p-4 font-mono text-xs min-h-[200px]">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/5">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">nikhil-dev · {model.toLowerCase()} · {channel.replace(' ', '-').toLowerCase()}</span>
                  </div>
                  <div className="space-y-1">
                    {logs.map((l, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={
                          l.startsWith('✓') ? 'text-db-emerald' :
                          l.startsWith('▶') ? 'text-db-cyan' :
                          'text-gray-300'
                        }
                      >
                        {l}
                      </motion.div>
                    ))}
                    {running && <span className="inline-block w-1.5 h-3 bg-db-cyan animate-pulse" />}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-center"
              >
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-db-cyan hover:text-white transition-colors group"
                >
                  Contact me for live demos
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[10px] font-mono text-gray-500 tracking-widest mb-1.5 uppercase">{label}</div>
      {children}
    </label>
  )
}

function Select({
  value, onChange, options, disabled,
}: { value: string; onChange: (v: string) => void; options: readonly string[] | string[]; disabled?: boolean }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        disabled={disabled}
        className="appearance-none w-full bg-black/40 border border-white/5 rounded-lg px-3 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-db-cyan/60 transition-colors pr-8 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {options.map(o => <option key={o} value={o} className="bg-db-surface">{o}</option>)}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">▼</span>
    </div>
  )
}
