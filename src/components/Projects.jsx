import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { projects } from '../data/content'

export default function Projects() {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const [distance, setDistance] = useState(0)

  // Measure how far the track needs to travel so its last card just clears the viewport.
  useEffect(() => {
    function measure() {
      if (!trackRef.current) return
      const trackWidth = trackRef.current.scrollWidth
      const viewportWidth = window.innerWidth
      setDistance(Math.max(trackWidth - viewportWidth + 64, 0))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // Outer wrapper is tall (100vh + distance); scrolling through it drives the horizontal move.
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start start', 'end end'],
  })
  const xRaw = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const x = useSpring(xRaw, { stiffness: 120, damping: 24, mass: 0.6 })

  return (
    <section id="projects" className="section" style={{ paddingLeft: 0, paddingRight: 0 }}>
      <div className="container section-head">
        <span className="section-num mono">03</span>
        <h2 className="section-title">Selected work</h2>
      </div>

      <div ref={wrapRef} style={{ height: `calc(100vh + ${distance}px)`, position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <motion.div
            ref={trackRef}
            style={{ display: 'flex', gap: 28, paddingLeft: 'var(--gutter)', paddingRight: 'var(--gutter)', x }}
          >
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} delay={i * 0.06} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
function ProjectCard({ project, delay }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 220, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 220, damping: 18 })

  function onMouseMove(e) {
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }
  function onMouseLeave() {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 200, damping: 16, delay }}
      whileHover={{ scale: 1.045, y: -8 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        flex: '0 0 min(82vw, 480px)',
        perspective: 800,
      }}
    >
      <motion.a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor
        data-cursor-color={`var(--${project.color})`}
        style={{
          rotateX,
          rotateY,
          height: 420,
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--line)',
          background: 'var(--card)',
          padding: 30,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          transformStyle: 'preserve-3d',
        }}
        className="pcard"
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 220,
            height: 220,
            borderRadius: '50%',
            filter: 'blur(70px)',
            opacity: 0.18,
            background: `var(--${project.color})`,
            pointerEvents: 'none',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--line)' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--line)' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--line)' }} />
          <span className="mono" style={{ fontSize: 11, color: 'var(--text-dim)', marginLeft: 10 }}>{project.num}</span>
        </div>

        <div>
          <div className="display" style={{ fontWeight: 700, fontSize: 'clamp(24px,3vw,32px)', margin: '18px 0 10px' }}>
            {project.title}
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: 14.5, lineHeight: 1.65, maxWidth: '44ch' }}>{project.desc}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
            {project.tags.map((t) => (
              <span
                key={t}
                className="mono"
                style={{
                  fontSize: 10.5,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  padding: '5px 10px',
                  border: '1px solid var(--line)',
                  borderRadius: 100,
                  color: 'var(--text-dim)',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <div
            className="mono"
            style={{
              marginTop: 22,
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: `var(--${project.color})`,
            }}
          >
            {project.linkLabel} <span className="arrow">→</span>
          </div>
        </div>
      </motion.a>
      <style>{`
        .pcard:hover .arrow { transform: translateX(4px); }
        .arrow { display: inline-block; transition: transform .25s ease; }
      `}</style>
    </motion.div>
  )
}
