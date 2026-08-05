import { motion } from 'framer-motion'
import { skillGroups } from '../data/content'

export default function Skills() {
  return (
    <section
      id="skills"
      style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="container section">
        <div className="section-head">
          <span className="section-num mono">04</span>
          <h2 className="section-title">Stack</h2>
        </div>

        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '48px 64px' }}
          className="skill-groups"
        >
          {skillGroups.map((g, gi) => (
            <div key={g.label}>
              <div
                className="mono"
                style={{ fontSize: 12, color: 'var(--yellow)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 18 }}
              >
                {g.label}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {g.items.map((item, i) => (
                  <motion.span
                    key={item}
                    data-cursor
                    initial={{ opacity: 0, y: 14, scale: 0.85 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    whileHover={{ scale: 1.12, rotate: [0, -3, 3, 0] }}
                    transition={{ type: 'spring', stiffness: 320, damping: 14, delay: gi * 0.05 + i * 0.04 }}
                    className="display"
                    style={{
                      fontWeight: 500,
                      fontSize: 14.5,
                      padding: '9px 16px',
                      border: '1px solid var(--line)',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'default',
                      display: 'inline-block',
                    }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .skill-groups { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
