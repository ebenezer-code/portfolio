import { motion } from 'framer-motion'
import { profile } from '../data/content'
import { Reveal } from './About'

export default function Contact() {
  return (
    <section id="contact" className="container section">
      <div className="section-head">
        <span className="section-num mono">05</span>
        <h2 className="section-title">Contact</h2>
      </div>

      <Reveal>
        <h3 className="display" style={{ fontWeight: 700, fontSize: 'clamp(36px,7vw,92px)', lineHeight: 1.02, letterSpacing: '-0.02em', maxWidth: '14ch' }}>
          Have a fast, real-time interface to <span style={{ color: 'var(--yellow)' }}>build?</span>
        </h3>
      </Reveal>

      <Reveal delay={0.1}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 40 }}>
          <motion.a
            href={`mailto:${profile.email}`}
            data-cursor
            data-cursor-color="var(--yellow)"
            whileHover={{ scale: 1.05, backgroundColor: 'var(--yellow)', color: '#0b0d12', borderColor: 'var(--yellow)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 16 }}
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '16px 26px',
              border: '1px solid var(--text)',
              borderRadius: 100,
              color: 'var(--text)',
            }}
          >
            Email me → {profile.email}
          </motion.a>

          <motion.a
            href={profile.resume}
            download
            data-cursor
            data-cursor-color="var(--cyan)"
            whileHover={{ scale: 1.05, borderColor: 'var(--cyan)', color: 'var(--cyan)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 16 }}
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '16px 26px',
              border: '1px solid var(--line)',
              borderRadius: 100,
              color: 'var(--text-dim)',
            }}
          >
            Download résumé ↓
          </motion.a>
        </div>
      </Reveal>

      <footer
        style={{
          marginTop: 100,
          paddingTop: 28,
          borderTop: '1px solid var(--line)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 16,
        }}
        className="mono"
      >
        <div style={{ fontSize: 11.5, color: 'var(--text-dim)' }}>© 2026 Ebenezer Noble. Built with React, held at 60fps.</div>
        <div style={{ display: 'flex', gap: 24, fontSize: 11.5, color: 'var(--text-dim)' }}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" data-cursor>GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-cursor>LinkedIn</a>
          <a href={`mailto:${profile.email}`} data-cursor>Email</a>
        </div>
      </footer>
    </section>
  )
}
