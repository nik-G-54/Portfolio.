const ROW_1 = [
  'Next.js', 'React', 'TypeScript', 'Redux', 'TailwindCSS', 'React3Fiber', 'HTML5', 'CSS3',
  'Next.js', 'React', 'TypeScript', 'Redux', 'TailwindCSS', 'React3Fiber', 'HTML5', 'CSS3',
]
const ROW_2 = [
  'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Firebase', 'MySQL', 'Git', 'Postman', 'Vercel', 'Render',
  'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Firebase', 'MySQL', 'Git', 'Postman', 'Vercel', 'Render',
]

function Pill({ name }: { name: string }) {
  return (
    <span className="glass rounded-full px-4 py-2 text-xs font-mono text-gray-400 whitespace-nowrap hover:text-db-cyan transition-colors">
      {name}
    </span>
  )
}

export default function IntegrationsTicker() {
  return (
    <section className="relative py-14 border-y border-white/5 bg-db-black overflow-hidden">
      <div className="text-center mb-8">
        <span className="text-gray-500 text-xs font-mono tracking-[0.25em] uppercase">
          My Core Technology Stack
        </span>
      </div>

      <div className="space-y-4">
        <div className="overflow-hidden mask-fade-x">
          <div className="ticker-wrap animate-ticker">
            {[...ROW_1, ...ROW_1].map((n, i) => (
              <Pill key={`r1-${i}`} name={n} />
            ))}
          </div>
        </div>

        <div className="overflow-hidden mask-fade-x">
          <div className="ticker-wrap animate-ticker-rev">
            {[...ROW_2, ...ROW_2].map((n, i) => (
              <Pill key={`r2-${i}`} name={n} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
