import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function Hud() {
  const [fps, setFps] = useState(60)
  const [scrollPct, setScrollPct] = useState(0)
  const [section, setSection] = useState('hero')
  const frames = useRef(0)
  const last = useRef(performance.now())

  useEffect(() => {
    let raf
    const tick = (now) => {
      frames.current++
      if (now - last.current >= 500) {
        setFps(Math.min(Math.round((frames.current * 1000) / (now - last.current)), 60))
        frames.current = 0
        last.current = now
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const pct = Math.round((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100) || 0
      setScrollPct(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSection(entry.target.id)
        })
      },
      { threshold: 0.5 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
      style={{
        position: 'fixed',
        bottom: 20,
        right: 20,
        zIndex: 200,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10.5,
        background: 'rgba(15,18,24,0.85)',
        backdropFilter: 'blur(8px)',
        border: '1px solid var(--line)',
        borderRadius: 10,
        padding: '10px 14px',
        minWidth: 168,
        boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          color: 'var(--text)',
          fontWeight: 700,
          letterSpacing: '0.08em',
          marginBottom: 6,
          textTransform: 'uppercase',
          fontSize: 9.5,
        }}
      >
        <motion.span
          animate={{ opacity: [1, 0.25, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--yellow)', display: 'inline-block' }}
        />
        perf.live
      </div>
      <Row label="fps" value={fps} />
      <Row label="scroll" value={`${scrollPct}%`} />
      <Row label="section" value={section} />
    </motion.div>
  )
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '2px 0', color: 'var(--text-dim)' }}>
      <span>{label}</span>
      <span style={{ color: 'var(--cyan)', fontWeight: 600 }}>{value}</span>
    </div>
  )
}
