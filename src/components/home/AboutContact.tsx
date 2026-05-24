import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Send } from 'lucide-react'
import Globe3D from '../ui/Globe3D'

const STATS = [
  { label: 'Based in India 🇮🇳' },
  { label: 'Open Source Contributor' },
  { label: 'LeetCode Problem Solver' },
]

export default function AboutContact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="about" className="relative py-28 px-6 bg-db-black overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
        {/* Left: About */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs font-mono text-db-cyan tracking-[0.3em] uppercase mb-4">About Me</div>
          <h2 className="font-syne font-extrabold text-4xl md:text-5xl text-white leading-tight">
            Interactive Frontend & <br /><span className="grad-text">Robust APIs</span>
          </h2>
          <p className="text-gray-400 mt-6 leading-relaxed text-base md:text-lg max-w-xl">
            I'm Nikhil, a passionate Full Stack Developer who loves building high-performance systems from the database layer to the user interface.
            I specialize in crafting elegant React/Next.js frameworks, designing interactive 3D WebGL interfaces with React Three Fiber, and resolving complex algorithms.
          </p>
          <div className="flex flex-wrap gap-2 mt-8">
            {STATS.map(s => (
              <span
                key={s.label}
                className="glass rounded-full px-4 py-1.5 text-xs font-mono text-gray-300"
              >
                {s.label}
              </span>
            ))}
          </div>

          {/* Interactive 3D Globe */}
          <div className="mt-10">
            <Globe3D />
          </div>
        </motion.div>

        {/* Right: Contact */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-2xl p-7 md:p-8"
        >
          <div className="text-xs font-mono text-db-violet tracking-[0.3em] uppercase mb-3">Contact</div>
          <h3 className="font-syne font-bold text-2xl md:text-3xl text-white mb-2">Let's Build Together</h3>
          <p className="text-sm text-gray-400 mb-7">Have an inquiry, a full-time opportunity, or want to collaborate on open-source? Let's connect!</p>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={submit}
                className="space-y-4"
              >
                <Input label="Name" value={form.name} onChange={v => setForm({ ...form, name: v })} required />
                <Input label="Email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} required />
                <div>
                  <div className="text-[10px] font-mono text-gray-500 tracking-widest uppercase mb-1.5">Message</div>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full bg-black/40 border border-white/5 rounded-lg px-3 py-2.5 text-sm text-white font-sans focus:outline-none focus:border-db-cyan/60 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="shimmer-btn w-full rounded-full py-3 text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  Send Message <Send size={14} />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-16 h-16 mx-auto rounded-full bg-db-emerald/15 border border-db-emerald/40 flex items-center justify-center mb-5 glow-emerald"
                >
                  <Check size={28} className="text-db-emerald" />
                </motion.div>
                <div className="font-syne font-bold text-xl text-white mb-2">Thanks!</div>
                <div className="text-sm text-gray-400">We'll be in touch.</div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Input({
  label, value, onChange, type = 'text', required,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <div className="text-[10px] font-mono text-gray-500 tracking-widest uppercase mb-1.5">{label}</div>
      <input
        type={type}
        value={value}
        required={required}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-black/40 border border-white/5 rounded-lg px-3 py-2.5 text-sm text-white font-sans focus:outline-none focus:border-db-cyan/60 transition-colors"
      />
    </label>
  )
}
