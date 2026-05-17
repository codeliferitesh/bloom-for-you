'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Petal {
  id: number
  x: number
  size: number
  delay: number
  duration: number
  color: string
  rotate: number
}

const COLORS = ['#f9a8c9', '#fbbf72', '#c4b5fd', '#6ee7b7', '#fda4af', '#fbcfe8']

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const generated = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: 8 + Math.random() * 18,
      delay: Math.random() * 6,
      duration: 8 + Math.random() * 10,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotate: Math.random() * 360,
    }))
    setPetals(generated)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{ left: `${petal.x}%`, top: '-40px' }}
          initial={{ y: -40, opacity: 0, rotate: petal.rotate }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(petal.id) * 80, Math.cos(petal.id) * 40, 0],
            rotate: [petal.rotate, petal.rotate + 360],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            delay: petal.delay,
            duration: petal.duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.4}
            viewBox="0 0 20 28"
            fill={petal.color}
            style={{ filter: `drop-shadow(0 0 4px ${petal.color}66)` }}
          >
            <ellipse cx="10" cy="14" rx="8" ry="13" fillOpacity="0.75" />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
