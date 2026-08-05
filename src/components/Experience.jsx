import { motion } from 'framer-motion'
import { experience, leadership } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="container section">
      <div className="section-head">
        <span className="section-num mono">02</span>
        <h2 className="section-title">Experience</h2>
      </div>

      <div style={{ borderTop: '1px solid var(--line)' }}>
        {experience.map((role, i) => (
          <RoleRow key={role.title + role.date} role={role} delay={i * 0.05} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
        style={{
          marginTop: 48,
          padding: '28px 26px',
          border: '1px dashed var(--line)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <div className="mono" style={{ fontSize: 11, color: 'var(--yellow)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
          {leadership.date} — {leadership.org}
        </div>
        <div className="display" style={{ fontWeight: 700, fontSize: 20, marginBottom: 12 }}>
          {leadership.title}
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {leadership.bullets.map((b) => (
            <li key={b} style={{ fontSize: 14, color: 'var(--text-dim)', paddingLeft: 18, position: 'relative', lineHeight: 1.6 }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--line)' }}>—</span>
              {b}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}

function RoleRow({ role, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 220, damping: 20, delay }}
      whileHover={{ x: 6 }}
      style={{
        display: 'grid',
        gridTemplateColumns: '130px 1fr',
        gap: 32,
        padding: '34px 0',
        borderBottom: '1px solid var(--line)',
      }}
      className="role-row"
    >
      <div className="mono" style={{ fontSize: 12, color: 'var(--yellow)', paddingTop: 4 }}>{role.date}</div>
      <div>
        <div className="display" style={{ fontWeight: 700, fontSize: 'clamp(19px,2.4vw,26px)', marginBottom: 4 }}>
          {role.title}
        </div>
        <div className="mono" style={{ fontSize: 12, color: 'var(--cyan)', marginBottom: 14, display: 'inline-flex', gap: 8, alignItems: 'center' }}>
          {role.company}
          {role.link && (
            <a href={role.link} target="_blank" rel="noopener noreferrer" data-cursor style={{ color: 'var(--text-dim)' }}>
              ↗ {role.linkLabel}
            </a>
          )}
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 720 }}>
          {role.bullets.map((b) => (
            <li key={b} style={{ fontSize: 14.5, color: 'var(--text-dim)', paddingLeft: 18, position: 'relative', lineHeight: 1.6 }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--line)' }}>—</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .role-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  )
}
