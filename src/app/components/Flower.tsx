'use client'
import { motion } from 'framer-motion'

interface FlowerProps {
  color: string
  size?: number
  delay?: number
  x: number
  y: number
}

export default function Flower({ color, size = 80, delay = 0, x, y }: FlowerProps) {
  const petalCount = 6
  const petals = Array.from({ length: petalCount })

  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ scale: 0, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ delay, duration: 1.2, type: 'spring', stiffness: 80 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30 + delay * 5, repeat: Infinity, ease: 'linear' }}
        style={{ width: size, height: size, position: 'relative' }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          style={{ filter: `drop-shadow(0 0 12px ${color}88)` }}
        >
          {/* Petals */}
          {petals.map((_, i) => (
            <motion.ellipse
              key={i}
              cx="50"
              cy="25"
              rx="10"
              ry="22"
              fill={color}
              fillOpacity="0.85"
              transform={`rotate(${i * 60}, 50, 50)`}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: delay + i * 0.08, duration: 0.6, ease: 'backOut' }}
              style={{ transformOrigin: '50px 50px' }}
            />
          ))}
          {/* Center */}
          <motion.circle
            cx="50"
            cy="50"
            r="13"
            fill="#fff8e7"
            fillOpacity="0.95"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.6, duration: 0.4, type: 'spring' }}
            style={{ transformOrigin: '50px 50px' }}
          />
          <motion.circle
            cx="50"
            cy="50"
            r="7"
            fill="#fbbf72"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.8, duration: 0.4, type: 'spring' }}
            style={{ transformOrigin: '50px 50px' }}
          />
        </svg>
      </motion.div>
    </motion.div>
  )
}
