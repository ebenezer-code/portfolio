import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [isHover, setIsHover] = useState(false)
  const [isDown, setIsDown] = useState(false)
  const [isFine, setIsFine] = useState(false)
  const [color, setColor] = useState('var(--yellow)')

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.6 })
  const dotX = useSpring(x, { stiffness: 900, damping: 40, mass: 0.3 })
  const dotY = useSpring(y, { stiffness: 900, damping: 40, mass: 0.3 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    setIsFine(fine)
    if (!fine) return

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const down = () => setIsDown(true)
    const up = () => setIsDown(false)

    const over = (e) => {
      const target = e.target.closest('a, button, [data-cursor]')
      if (target) {
        setIsHover(true)
        setColor(target.getAttribute('data-cursor-color') || 'var(--cyan)')
      } else {
        setIsHover(false)
        setColor('var(--yellow)')
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('mouseover', over)
    }
  }, [x, y])

  if (!isFine) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 9999,
          borderRadius: '50%',
          border: `2px solid ${color}`,
          background: isHover ? `${color}22` : 'transparent',
        }}
        animate={{
          width: isHover ? 64 : 34,
          height: isHover ? 64 : 34,
          scale: isDown ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      />
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 9999,
          borderRadius: '50%',
          background: color,
        }}
        animate={{
          width: isHover ? 6 : 9,
          height: isHover ? 6 : 9,
          scale: isDown ? 1.4 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 24 }}
      />
    </>
  )
}
