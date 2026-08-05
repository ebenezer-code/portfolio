import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { stats } from '../data/content'

export default function Stats() {
  return (
    <div
      className="container"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 32,
        paddingTop: 48,
        paddingBottom: 48,
      }}
    >
      {stats.map((s, i) => (
        <StatCard key={s.label} stat={s} delay={i * 0.08} />
      ))}
    </div>
  )
}

function StatCard({ stat, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, stat.value, {
      duration: 1.4,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, stat.value, delay])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
      style={{
        border: '1px solid var(--line)',
        borderRadius: 'var(--radius-md)',
        padding: '26px 22px',
        background: 'var(--card)',
      }}
    >
      <div className="display" style={{ fontWeight: 700, fontSize: 'clamp(30px,4vw,44px)', color: 'var(--cyan)' }}>
        {display}
        {stat.suffix}
      </div>
      <div className="mono" style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 8, lineHeight: 1.5 }}>
        {stat.label}
      </div>
    </motion.div>
  )
}
