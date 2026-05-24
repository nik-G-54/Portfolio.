import { useEffect, useRef } from 'react'
import { Github, Linkedin, Code } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const COLS = [
  {
    title: 'Navigation',
    links: ['Home', 'Expertise', 'Workflow', 'Projects', 'Contact'],
    hrefs: ['#hero', '#expertise', '#workflow', '#projects', '#about'],
  },
  {
    title: 'Featured Projects',
    links: ['lastProject', 'React3Fiber Showcase', 'lastProject API', '3D UI Canvas'],
    hrefs: ['#projects', '#projects', '#projects', '#projects'],
  },
  {
    title: 'Connect',
    links: ['GitHub', 'LinkedIn', 'LeetCode', 'Email'],
    hrefs: [
      'https://github.com/nik-G-54',
      'https://www.linkedin.com/in/nikhil-gupta-801a08383/',
      'https://leetcode.com/u/Nikhil_gupta542006/',
      'mailto:nikhilguptasgrr542006@gmail.com',
    ],
  },
]

export default function HomeFooter() {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!lineRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.shimmer-line',
        { x: '-100%', opacity: 0 },
        {
          x: '100%',
          opacity: 1,
          duration: 2.4,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: lineRef.current, start: 'top 95%' },
        },
      )
    }, lineRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer className="relative bg-db-black border-t border-white/5">
      {/* Shimmer line */}
      <div ref={lineRef} className="absolute top-0 left-0 right-0 h-px overflow-hidden">
        <div
          className="shimmer-line absolute inset-y-0 w-1/3"
          style={{
            background: 'linear-gradient(90deg, transparent, #00F0FF, transparent)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-db-cyan animate-glow-pulse" />
            <span className="font-syne font-extrabold text-xl">
              <span className="text-white">Nikhil</span>
              <span className="text-db-cyan">.dev</span>
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-5 max-w-xs">
            Full stack developer building scalable web solutions and interactive 3D WebGL user experiences.
          </p>
          <div className="flex gap-2">
            <Social Icon={Github} href="https://github.com/nik-G-54" label="GitHub" />
            <Social Icon={Linkedin} href="https://www.linkedin.com/in/nikhil-gupta-801a08383/" label="LinkedIn" />
            <Social Icon={Code} href="https://leetcode.com/u/Nikhil_gupta542006/" label="LeetCode" />
          </div>
        </div>

        {COLS.map(col => (
          <div key={col.title}>
            <div className="text-[11px] font-mono text-gray-500 tracking-[0.2em] uppercase mb-4">
              {col.title}
            </div>
            <ul className="space-y-2">
              {col.links.map((l, idx) => (
                <li key={l}>
                  <a
                    href={col.hrefs[idx]}
                    target={col.hrefs[idx].startsWith('http') ? "_blank" : undefined}
                    rel={col.hrefs[idx].startsWith('http') ? "noopener noreferrer" : undefined}
                    className="text-sm text-gray-400 hover:text-db-cyan transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-gray-500 font-mono">
            © 2026 Nikhil Dev · All rights reserved
          </div>
          <div className="text-xs text-gray-600 font-mono">
            Crafted with React, Tailwind, Three.js & GSAP
          </div>
        </div>
      </div>
    </footer>
  )
}

function Social({ Icon, href, label }: { Icon: typeof Github; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-db-cyan hover:glow-cyan transition-all"
    >
      <Icon size={15} />
    </a>
  )
}
