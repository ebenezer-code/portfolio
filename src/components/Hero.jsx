import { motion } from 'framer-motion'
import { profile } from '../data/content'

const nameLines = ['EBENEZER', 'NOBLE']

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
}
const line = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 220, damping: 20 } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="container"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        paddingTop: 140,
        paddingBottom: 80,
        overflow: 'hidden',
      }}
    >
      <Blobs />

      <motion.div initial="hidden" animate="show" variants={container} style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          variants={fadeUp}
          className="mono"
          style={{
            fontSize: 12,
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: 'var(--yellow)',
            marginBottom: 18,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ width: 24, height: 1, background: 'var(--yellow)', display: 'inline-block' }} />
          {profile.role} — {profile.location}
        </motion.div>

        <h1
          className="display"
          style={{
            fontWeight: 700,
            fontSize: 'clamp(48px, 10.5vw, 160px)',
            lineHeight: 0.92,
            letterSpacing: '-0.02em',
          }}
        >
          {nameLines.map((word) => (
            <span key={word} style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span variants={line} style={{ display: 'inline-block' }}>
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          variants={fadeUp}
          className="display"
          style={{
            fontWeight: 600,
            fontSize: 'clamp(19px, 2.8vw, 32px)',
            color: 'var(--text-dim)',
            marginTop: 20,
            maxWidth: 800,
          }}
        >
          I build interfaces that hold <em style={{ fontStyle: 'normal', color: 'var(--cyan)' }}>60fps</em> under real
          load, and ship them with <em style={{ fontStyle: 'normal', color: 'var(--yellow)' }}>90+</em> Lighthouse
          scores.
        </motion.p>

        <motion.div variants={fadeUp} style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 40 }}>
          <a
            href={profile.resume}
            download
            data-cursor
            data-cursor-color="var(--yellow)"
            className="mono"
            style={{
              fontSize: 13,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '15px 26px',
              borderRadius: 100,
              background: 'var(--yellow)',
              color: '#0b0d12',
              fontWeight: 700,
            }}
          >
            Download résumé ↓
          </a>
          <a
            href={`mailto:${profile.email}`}
            data-cursor
            data-cursor-color="var(--cyan)"
            className="mono"
            style={{
              fontSize: 13,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              padding: '15px 26px',
              borderRadius: 100,
              border: '1px solid var(--line)',
              color: 'var(--text)',
            }}
          >
            Get in touch
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mono"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 34, fontSize: 12, color: 'var(--text-dim)' }}
        >
          <a href={profile.github} target="_blank" rel="noopener noreferrer" data-cursor style={{ borderBottom: '1px solid var(--line)' }}>
            {profile.githubLabel}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-cursor style={{ borderBottom: '1px solid var(--line)' }}>
            {profile.linkedinLabel}
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="mono"
        style={{
          position: 'absolute',
          bottom: 36,
          left: 'var(--gutter)',
          fontSize: 11,
          color: 'var(--text-dim)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}
      >
        <span style={{ width: 1, height: 32, background: 'var(--line)', position: 'relative', overflow: 'hidden' }}>
          <motion.span
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '40%', background: 'var(--yellow)' }}
            animate={{ y: [-20, 60] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        scroll
      </motion.div>
    </section>
  )
}

function Blobs() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
      <motion.div
        animate={{ y: [0, -26, 0], x: [0, 16, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '8%',
          right: '6%',
          width: 220,
          height: 220,
          borderRadius: '48% 52% 60% 40% / 50% 45% 55% 50%',
          background: 'radial-gradient(circle at 30% 30%, var(--cyan), transparent 70%)',
          opacity: 0.25,
          filter: 'blur(10px)',
        }}
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '12%',
          right: '20%',
          width: 140,
          height: 140,
          borderRadius: '60% 40% 45% 55% / 55% 60% 40% 45%',
          background: 'radial-gradient(circle at 40% 40%, var(--yellow), transparent 70%)',
          opacity: 0.2,
          filter: 'blur(8px)',
        }}
      />
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        style={{
          position: 'absolute',
          top: '46%',
          right: '2%',
          width: 90,
          height: 90,
          borderRadius: '50%',
          border: '1px solid var(--line)',
          opacity: 0.6,
        }}
      />
    </div>
  )
}
