import { motion } from 'framer-motion'
import { facts } from '../data/content'
import Stats from './Stats'

export default function About() {
  return (
    <section
      id="about"
      style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="container section">
        <div className="section-head">
          <span className="section-num mono">01</span>
          <h2 className="section-title">About</h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,0.95fr) minmax(0,1.4fr)',
            gap: 64,
          }}
          className="about-grid"
        >
          <Reveal>
            <p className="display" style={{ fontWeight: 600, fontSize: 'clamp(21px,2.6vw,31px)', lineHeight: 1.45 }}>
              Software engineer with a computer science background, currently building{' '}
              <span style={{ color: 'var(--yellow)' }}>Land Reserve Protocol</span> as co-founder and frontend lead —
              engineering real-time dashboards that stay smooth under{' '}
              <span style={{ color: 'var(--cyan)' }}>high-frequency blockchain data</span>. Five years in, across
              fintech, Web3, and event platforms, always at the point where good design meets fast code.
            </p>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignSelf: 'start' }}>
            {facts.map((f, i) => (
              <Reveal key={f.k} delay={i * 0.06}>
                <div style={{ borderTop: '1px solid var(--line)', paddingTop: 14 }}>
                  <div className="mono" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-dim)', marginBottom: 6 }}>
                    {f.k}
                  </div>
                  <div className="mono" style={{ fontSize: 15 }}>{f.v}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Stats />

      <style>{`
        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

export function Reveal({ children, delay = 0, y = 22 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 240, damping: 20, delay }}
    >
      {children}
    </motion.div>
  )
}
