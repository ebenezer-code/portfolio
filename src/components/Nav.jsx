import { motion } from 'framer-motion'
import { profile } from '../data/content'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.1 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '26px var(--gutter)',
        mixBlendMode: 'difference',
      }}
    >
      <a href="#hero" className="mono" style={{ fontWeight: 700, fontSize: 14, letterSpacing: '0.05em' }}>
        EN / 2026
      </a>
      <ul style={{ display: 'flex', gap: 'clamp(14px, 3vw, 32px)', listStyle: 'none' }} className="nav-links">
        {links.map((l) => (
          <li key={l.href}>
            <NavLink href={l.href}>{l.label}</NavLink>
          </li>
        ))}
        <li>
          <a
            href={profile.resume}
            download
            data-cursor
            data-cursor-color="var(--yellow)"
            className="mono"
            style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--yellow)' }}
          >
            Résumé ↓
          </a>
        </li>
      </ul>
    </motion.nav>
  )
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      data-cursor
      className="mono"
      style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}
    >
      {children}
    </a>
  )
}
