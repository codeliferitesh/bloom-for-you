'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import CustomCursor from './components/CustomCursor'
import CanvasPetals from './components/CanvasPetals'
import FloatingEmojis from './components/FloatingEmojis'
import Landing from './components/Landing'
import BloomReveal from './components/BloomReveal'
import MusicPlayer from './components/MusicPlayer'
import ClickBurst from './components/ClickBurst'

export default function Home() {
  const [name,setName]=useState<string|null>(null)

  // Support ?name=xyz URL
  useEffect(()=>{
    const p=new URLSearchParams(window.location.search).get('name')
    if(p) setName(decodeURIComponent(p))
  },[])

  return (
    <main className="noise min-h-screen" style={{background:'linear-gradient(135deg,#0d0a1a 0%,#150a22 35%,#0f1020 70%,#0d1318 100%)'}}>
      <CustomCursor />
      <ClickBurst />
      <MusicPlayer />

      {/* Canvas petals only when bloomed */}
      <CanvasPetals active={!!name} />

      <AnimatePresence mode="wait">
        {!name ? (
          <motion.div key="landing"><Landing onSubmit={setName} /></motion.div>
        ) : (
          <motion.div key="bloom" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>
            <FloatingEmojis />
            <BloomReveal name={name} onReplay={()=>{setName(null);window.history.replaceState({},'',window.location.pathname)}} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Blush overlay when bloomed */}
      <AnimatePresence>
        {name && (
          <motion.div className="fixed inset-0 pointer-events-none z-5"
            style={{background:'radial-gradient(ellipse 100% 60% at 50% 0%,rgba(249,168,201,0.06) 0%,transparent 60%)'}}
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:1}} />
        )}
      </AnimatePresence>

      <motion.footer className="fixed bottom-4 left-0 right-0 text-center z-50"
        initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2}}>
        <p className="font-body text-white/18 text-xs tracking-widest">Made with love by Ritesh 💖</p>
      </motion.footer>
    </main>
  )
}
