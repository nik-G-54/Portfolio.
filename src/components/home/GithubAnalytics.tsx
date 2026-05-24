import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GitHubCalendar } from 'react-github-calendar'
import { GlobalSpotlight, ParticleCard } from '../ui/MagicBento'

export default function GithubAnalytics() {
  const gridRef = useRef<HTMLDivElement>(null)

  const handleImageLoad = () => {
    // Force GSAP ScrollTrigger and Lenis to recalculate page metrics after dynamic assets load
    ScrollTrigger.refresh()
    if ((window as any).lenis) {
      ;(window as any).lenis.resize()
    }
  }

  useEffect(() => {
    // Recalculate metrics shortly after mount to ensure the live calendar matches bounds perfectly
    const timer = setTimeout(() => {
      handleImageLoad()
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="analytics" className="relative py-28 px-6 bg-db-black overflow-hidden border-t border-white/5">
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-db-cyan tracking-[0.3em] uppercase mb-4">Analytics</div>
          <h2 className="font-syne font-extrabold text-4xl md:text-5xl text-white leading-tight">
            Code Activity & <span className="grad-text">Metrics</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Live trackers displaying continuous developer streaks, repository stats, language profiles, and algorithms solved.
          </p>
        </motion.div>

        {/* Dashboard Grid */}
        <div className="space-y-6 bento-section" ref={gridRef}>
          {/* Global Spotlight covering all cards in the grid */}
          <GlobalSpotlight 
            gridRef={gridRef}
            spotlightRadius={350}
            glowColor="132, 0, 255"
          />

          {/* Row 1: Stats & Top Languages & Streak */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Github Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="h-full min-h-[220px]"
            >
              <ParticleCard
                className="h-full glass rounded-2xl hover:glow-cyan transition-shadow magic-bento-card magic-bento-card--border-glow p-4 flex flex-col items-center justify-center"
                style={{
                  background: 'linear-gradient(180deg, rgba(0,240,255,0.04) 0%, rgba(255,255,255,0.01) 60%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  '--glow-rgb': '0, 240, 255',
                  padding: '1rem',
                  aspectRatio: 'auto',
                } as any}
                glowColor="0, 240, 255"
                enableTilt={true}
                enableMagnetism={true}
                particleCount={12}
              >
                <h4 className="text-xs font-mono text-gray-400 mb-3 tracking-widest uppercase text-center w-full">GitHub Statistics</h4>
                <div className="flex-1 flex items-center justify-center w-full overflow-hidden">
                  <img
                    src="https://github-readme-stats-sigma-five.vercel.app/api?username=nik-G-54&show_icons=true&theme=tokyonight&include_all_commits=true&count_private=true&hide_border=true&bg_color=0D1117"
                    alt="Nikhil's GitHub Stats"
                    className="max-w-full h-[180px] object-contain rounded-lg"
                    onLoad={handleImageLoad}
                    loading="lazy"
                  />
                </div>
              </ParticleCard>
            </motion.div>

            {/* GitHub Activity Graph Card */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-full min-h-[220px]"
            >
              <ParticleCard
                className="h-full glass rounded-2xl hover:glow-violet transition-shadow magic-bento-card magic-bento-card--border-glow p-4 flex flex-col items-center justify-center"
                style={{
                  background: 'linear-gradient(180deg, rgba(124,58,237,0.04) 0%, rgba(255,255,255,0.01) 60%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  '--glow-rgb': '124, 58, 237',
                  padding: '1rem',
                  aspectRatio: 'auto',
                } as any}
                glowColor="124, 58, 237"
                enableTilt={true}
                enableMagnetism={true}
                particleCount={12}
              >
                <h4 className="text-xs font-mono text-gray-400 mb-3 tracking-widest uppercase text-center w-full">Contribution Activity</h4>
                <div className="flex-1 flex items-center justify-center w-full overflow-hidden">
                  <img
                    src="https://github-readme-activity-graph.vercel.app/graph?username=nik-G-54&theme=tokyo-night&hide_border=true&bg_color=0D1117"
                    alt="Nikhil's Contribution Activity Graph"
                    className="max-w-full h-[180px] object-contain rounded-lg"
                    onLoad={handleImageLoad}
                    loading="lazy"
                  />
                </div>
              </ParticleCard>
            </motion.div>

            {/* Top Languages Card */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-full min-h-[220px]"
            >
              <ParticleCard
                className="h-full glass rounded-2xl hover:glow-cyan transition-shadow magic-bento-card magic-bento-card--border-glow p-4 flex flex-col items-center justify-center"
                style={{
                  background: 'linear-gradient(180deg, rgba(0,240,255,0.04) 0%, rgba(255,255,255,0.01) 60%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  '--glow-rgb': '0, 240, 255',
                  padding: '1rem',
                  aspectRatio: 'auto',
                } as any}
                glowColor="0, 240, 255"
                enableTilt={true}
                enableMagnetism={true}
                particleCount={12}
              >
                <h4 className="text-xs font-mono text-gray-400 mb-3 tracking-widest uppercase text-center w-full">Language Profile</h4>
                <div className="flex-1 flex items-center justify-center w-full overflow-hidden">
                  <img
                    src="https://github-readme-stats-sigma-five.vercel.app/api/top-langs/?username=nik-G-54&layout=compact&langs_count=8&theme=tokyonight&hide_border=true&bg_color=0D1117"
                    alt="Nikhil's Top Languages"
                    className="max-w-full h-[180px] object-contain rounded-lg"
                    onLoad={handleImageLoad}
                    loading="lazy"
                  />
                </div>
              </ParticleCard>
            </motion.div>
          </div>

          {/* Row 2: Live GitHub Contribution Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <ParticleCard
              className="w-full glass rounded-2xl hover:glow-emerald transition-shadow magic-bento-card magic-bento-card--border-glow p-6 flex flex-col items-center justify-center"
              style={{
                background: 'linear-gradient(180deg, rgba(16,185,129,0.04) 0%, rgba(255,255,255,0.01) 60%)',
                border: '1px solid rgba(255,255,255,0.06)',
                '--glow-rgb': '16, 185, 129',
                padding: '1.5rem',
                aspectRatio: 'auto',
              } as any}
              glowColor="16, 185, 129"
              enableTilt={true}
              enableMagnetism={false}
              particleCount={18}
            >
              <h4 className="text-xs font-mono text-gray-400 mb-4 tracking-widest uppercase self-start">Contribution Calendar</h4>
              <div className="w-full overflow-x-auto flex justify-center py-2 no-visible-scrollbar text-white min-h-[160px] select-none">
                <GitHubCalendar 
                  username="nik-G-54"
                  colorScheme="dark"
                  theme={{
                    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                  }}
                  blockMargin={4}
                  blockSize={12}
                />
              </div>
            </ParticleCard>
          </motion.div>

          {/* Row 3: LeetCode Competitive Programming Solved Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <ParticleCard
              className="w-full glass rounded-2xl hover:glow-amber transition-shadow magic-bento-card magic-bento-card--border-glow p-6 flex flex-col items-center justify-center"
              style={{
                background: 'linear-gradient(180deg, rgba(245,158,11,0.04) 0%, rgba(255,255,255,0.01) 60%)',
                border: '1px solid rgba(255,255,255,0.06)',
                '--glow-rgb': '245, 158, 11',
                padding: '1.5rem',
                aspectRatio: 'auto',
              } as any}
              glowColor="245, 158, 11"
              enableTilt={true}
              enableMagnetism={false}
              particleCount={18}
            >
              <h4 className="text-xs font-mono text-gray-400 mb-4 tracking-widest uppercase self-start">Competitive Programming (LeetCode)</h4>
              <a
                href="https://leetcode.com/u/Nikhil_gupta542006/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex justify-center py-2"
              >
                <img
                  src="https://leetcard.jacoblin.cool/Nikhil_gupta542006?theme=dark&font=Karma&ext=heatmap"
                  alt="Nikhil's LeetCode Stats"
                  className="max-w-full md:max-w-3xl h-[280px] object-contain rounded-lg"
                  onLoad={handleImageLoad}
                  loading="lazy"
                />
              </a>
            </ParticleCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
