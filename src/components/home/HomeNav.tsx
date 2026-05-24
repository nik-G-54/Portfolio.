import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#about' },
]

export default function HomeNav({ onScrollTo }: { onScrollTo?: (id: string) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onScrollTo && href.startsWith('#')) {
      e.preventDefault()
      onScrollTo(href)
    }
  }

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-black/70 backdrop-blur-2xl border-b border-white/5 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')} className="flex items-center gap-2 group">
          <span className="relative w-2.5 h-2.5">
            <span className="absolute inset-0 rounded-full bg-db-cyan animate-glow-pulse" />
            <span className="absolute inset-0 rounded-full bg-db-cyan blur-md opacity-70 animate-glow-pulse" />
          </span>
          <span className="font-syne font-extrabold text-xl tracking-tight">
            <span className="text-white">Nikhil</span>
            <span className="text-db-cyan">.dev</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              onClick={(e) => handleLinkClick(e, l.href)}
              className="nav-link text-sm text-gray-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://www.linkedin.com/in/nikhil-gupta-801a08383/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-sm px-4 py-2 rounded-full"
          >
            LinkedIn
          </a>
          <a
            href="mailto:nikhilguptasgrr542006@gmail.com"
            className="shimmer-btn text-sm px-5 py-2 rounded-full inline-flex items-center gap-2"
          >
            Email Me <span aria-hidden>→</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="md:hidden p-2 text-white"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-db-black/95 backdrop-blur-xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
              <span className="font-syne font-extrabold text-xl">
                <span className="text-white">Nikhil</span>
                <span className="text-db-cyan">.dev</span>
              </span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-white p-2">
                <X size={22} />
              </button>
            </div>
            <motion.nav
              variants={{
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
              initial="hidden"
              animate="show"
              className="flex flex-col items-center justify-center flex-1 gap-6"
            >
              {links.map(l => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => {
                    setOpen(false)
                    handleLinkClick(e, l.href)
                  }}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="text-2xl font-syne text-white hover:text-db-cyan transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
                className="flex gap-3 mt-6"
              >
                <a 
                  href="https://www.linkedin.com/in/nikhil-gupta-801a08383/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  onClick={() => setOpen(false)} 
                  className="btn-ghost text-sm px-5 py-2.5 rounded-full"
                >
                  LinkedIn
                </a>
                <a 
                  href="mailto:nikhilguptasgrr542006@gmail.com" 
                  onClick={() => setOpen(false)} 
                  className="shimmer-btn text-sm px-5 py-2.5 rounded-full"
                >
                  Email Me →
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
