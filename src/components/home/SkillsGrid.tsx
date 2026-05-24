import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Sparkles, Search, Globe, Mail, Calendar, Save, FileText, Zap,
  PenLine, ListPlus, RefreshCw, Hash, MessageSquare, Send, Phone,
} from 'lucide-react'
import { GlobalSpotlight, ParticleCard } from '../ui/MagicBento'

type Skill = {
  name: string
  Icon: typeof Sparkles
  glow: 'cyan' | 'violet' | 'amber' | 'emerald'
  desc: string
}

const SKILLS: Skill[] = [
  { name: 'Next.js',        Icon: Sparkles,     glow: 'cyan',    desc: 'React framework for server-rendered, performant web apps.' },
  { name: 'React.js',       Icon: Globe,        glow: 'cyan',    desc: 'Component-driven frontend UI development.' },
  { name: 'TypeScript',     Icon: FileText,     glow: 'cyan',    desc: 'Strict type safety layer built over JavaScript.' },
  { name: 'Redux Toolkit',  Icon: RefreshCw,    glow: 'cyan',    desc: 'Predictable state management for global application states.' },
  { name: 'Tailwind CSS',   Icon: PenLine,      glow: 'cyan',    desc: 'Utility-first utility styling for responsive and sleek designs.' },
  { name: 'React3Fiber',    Icon: Sparkles,     glow: 'amber',   desc: 'Immersive, interactive 3D WebGL interfaces via Three.js.' },
  { name: 'Node.js',        Icon: Zap,          glow: 'violet',  desc: 'Event-driven, high-concurrency server runtime.' },
  { name: 'Express.js',     Icon: ListPlus,     glow: 'violet',  desc: 'REST API routing, middle-wares, and backend flow controls.' },
  { name: 'MongoDB',        Icon: Save,         glow: 'violet',  desc: 'Document-oriented NoSQL database for flexible data schemas.' },
  { name: 'MySQL',          Icon: Save,         glow: 'violet',  desc: 'Structured, relational SQL database structures.' },
  { name: 'Redis Cache',    Icon: RefreshCw,    glow: 'violet',  desc: 'High-speed, in-memory cache and data store.' },
  { name: 'Firebase',       Icon: Zap,          glow: 'amber',   desc: 'Google BaaS: Real-time DB, Auth, and Hosting.' },
  { name: 'Git & GitHub',   Icon: Hash,         glow: 'emerald', desc: 'Distributed version control and open source contribution.' },
  { name: 'Postman APIs',   Icon: MessageSquare, glow: 'emerald', desc: 'Comprehensive API checking, testing, and debugging.' },
  { name: 'DSA & LeetCode', Icon: Search,       glow: 'emerald', desc: 'Mastering data structures & algorithms for problem solving.' },
]

const glowMap: Record<Skill['glow'], { color: string; class: string }> = {
  cyan:    { color: '#00F0FF', class: 'group-hover:glow-cyan' },
  violet:  { color: '#7C3AED', class: 'group-hover:glow-violet' },
  amber:   { color: '#F59E0B', class: 'group-hover:glow-amber' },
  emerald: { color: '#10B981', class: 'group-hover:glow-emerald' },
}

const rgbGlowMap: Record<Skill['glow'], string> = {
  cyan: '0, 240, 255',
  violet: '124, 58, 237',
  amber: '245, 158, 11',
  emerald: '16, 185, 129',
}

function SkillCard({ skill, i }: { skill: Skill; i: number }) {
  const g = glowMap[skill.glow]
  const rgb = rgbGlowMap[skill.glow]
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: i * 0.03 }}
    >
      <ParticleCard
        className={`group relative glass rounded-xl cursor-pointer transition-shadow magic-bento-card magic-bento-card--border-glow ${g.class}`}
        style={{
          padding: '1rem',
          minHeight: 'auto',
          aspectRatio: 'auto',
          backgroundColor: 'transparent',
          '--glow-rgb': rgb,
        } as any}
        disableAnimations={false}
        particleCount={12}
        glowColor={rgb}
        enableTilt={true}
        clickEffect={true}
        enableMagnetism={true}
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-all"
          style={{
            background: `${g.color}10`,
            color: g.color,
            filter: `drop-shadow(0 0 8px ${g.color}66)`,
          }}
        >
          <skill.Icon size={18} />
        </div>
        <div className="font-mono text-[11px] text-gray-300 truncate">{skill.name}</div>

        {/* Tooltip */}
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 -translate-y-full opacity-0 group-hover:opacity-100 transition-opacity z-20 w-48">
          <div className="glass-strong rounded-lg p-2.5 text-[11px] text-gray-300 leading-snug shadow-xl">
            {skill.desc}
          </div>
        </div>
      </ParticleCard>
    </motion.div>
  )
}

export default function SkillsGrid() {
  const gridRef = useRef<HTMLDivElement>(null)
  return (
    <section
      id="expertise"
      className="relative py-28 px-6 overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 15% 50%, rgba(124,58,237,0.08) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(0,240,255,0.06) 0%, transparent 55%), #030712',
      }}
    >
      <div className="max-w-7xl mx-auto bento-section" ref={gridRef}>
        <GlobalSpotlight 
          gridRef={gridRef}
          spotlightRadius={300}
          glowColor="0, 240, 255"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="text-xs font-mono text-db-violet tracking-[0.3em] uppercase mb-4">Technical Arsenal</div>
          <h2 className="font-syne font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            15 Core Technologies. <br />
            <span className="grad-text">Mastered & Shipped.</span>
          </h2>
          <p className="text-gray-400 mt-5 max-w-xl mx-auto">
            A versatile set of frontend frameworks, backend engines, databases, and DevOps tools to deliver production-grade applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {SKILLS.map((s, i) => (
            <SkillCard key={s.name} skill={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
