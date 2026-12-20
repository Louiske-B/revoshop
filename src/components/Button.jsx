import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

/** Magnetic hover wrapper — buttons drift gently toward the cursor. */
export function Magnetic({ children, strength = 0.28, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  const move = (e) => {
    if (reduce || e.pointerType === 'touch') return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ x: sx, y: sy }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  )
}

/** Button or router link with the REVO® look and the magnetic effect. */
export default function Button({ to, href, variant = 'solid', magnetic = true, className = '', children, ...rest }) {
  const cls = `${variant === 'solid' ? 'btn-solid' : 'btn-ghost'} ${className}`
  let el
  if (to) el = <Link to={to} className={cls} {...rest}>{children}</Link>
  else if (href) el = <a href={href} className={cls} {...rest}>{children}</a>
  else el = <button className={cls} {...rest}>{children}</button>
  return magnetic ? <Magnetic>{el}</Magnetic> : el
}
