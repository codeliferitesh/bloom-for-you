'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function MusicPlayer() {
  const [muted, setMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio('/song.mp3')
    audio.volume = 0.07
    audio.loop = true
    audioRef.current = audio

    // Try autoplay, fallback to play on first user interaction
    const tryPlay = () => {
      audio.play().catch(() => {})
    }

    const onInteract = () => {
      audio.play().catch(() => {})
      window.removeEventListener('click', onInteract)
      window.removeEventListener('keydown', onInteract)
    }

    setTimeout(() => {
      tryPlay()
      window.addEventListener('click', onInteract)
      window.addEventListener('keydown', onInteract)
    }, 800)

    return () => {
      audio.pause()
      audio.src = ''
      window.removeEventListener('click', onInteract)
      window.removeEventListener('keydown', onInteract)
    }
  }, [])

  useEffect(() => {
    if (!audioRef.current) return
    if (muted) {
      audioRef.current.volume = 0
    } else {
      // Fade back in smoothly
      let vol = 0
      const fade = setInterval(() => {
        vol = Math.min(0.07, vol + 0.005)
        if (audioRef.current) audioRef.current.volume = vol
        if (vol >= 0.07) clearInterval(fade)
      }, 50)
    }
  }, [muted])

  return (
    <motion.button
      onClick={() => setMuted(!muted)}
      className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-body text-white/80 hover:text-white transition-all"
      style={{
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: '0 4px 20px rgba(249,168,201,0.15)',
      }}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      whileHover={{ scale: 1.05, boxShadow: '0 4px 30px rgba(249,168,201,0.3)' }}
      whileTap={{ scale: 0.95 }}
    >
      {muted ? (
        <>
          <span className="text-lg">🔇</span>
          <span>Music Off</span>
        </>
      ) : (
        <>
          <motion.span
            className="text-lg"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            🎵
          </motion.span>
          <span>Music On</span>
        </>
      )}
    </motion.button>
  )
}