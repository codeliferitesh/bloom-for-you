'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const MESSAGES=[
  "You deserve all the happiness in this world 🌼",
  "You are more special than you realize 💛",
  "Even today, you made it — and that matters 🌸",
  "You are loved. Always. 💖",
  "You matter more than you think. Never forget that.",
  "The world is genuinely better because you're in it 🌍",
  "You carry so much strength, even when it doesn't feel that way 💪",
  "Kindness lives in you — share some with yourself today 🤍",
  "Even the darkest night will end. And the dawn will bloom 🌅",
  "You are not behind. You are right on time 🕊️",
  "Someone out there is grateful you exist 💌",
  "Your feelings are valid. Your journey is real. Keep going 🌱",
  "Breathe. You are exactly where you need to be ✨",
  "The best chapters of your story are still unwritten 📖",
  "You have survived every hard day so far. That's everything 🌟",
  "Softness is not weakness — it is your superpower 🌸",
  "Today, you deserve gentleness — especially from yourself 🌷",
  "Growth is happening even when you can't see it 🌿",
  "You are a whole universe of wonderful things 🌌",
  "It's okay to rest. Flowers need rain and stillness too 🌧️",
  "You are seen. You are heard. You are enough. 💖",
  "This too shall pass — and beauty is waiting on the other side 🌈",
]

const FLOWER_GRID=[
  {emoji:'🌸',x:5,y:10,size:52,delay:0.3},{emoji:'🌹',x:88,y:8,size:48,delay:0.5},
  {emoji:'🌻',x:3,y:65,size:56,delay:0.7},{emoji:'🌷',x:86,y:60,size:50,delay:0.6},
  {emoji:'🌼',x:45,y:4,size:44,delay:0.9},{emoji:'💮',x:48,y:82,size:48,delay:1.0},
  {emoji:'🌺',x:20,y:35,size:42,delay:1.1},{emoji:'🌸',x:74,y:33,size:46,delay:0.8},
  {emoji:'🌹',x:60,y:12,size:40,delay:1.2},{emoji:'🌻',x:28,y:75,size:44,delay:1.3},
  {emoji:'🌷',x:70,y:78,size:42,delay:1.4},{emoji:'🌼',x:15,y:18,size:38,delay:1.5},
]

interface Props { name:string; onReplay:()=>void }

export default function BloomReveal({ name, onReplay }: Props) {
  const [msgIndex,setMsgIndex]=useState(0)
  const [loading,setLoading]=useState(true)
  const [messages,setMessages]=useState<string[]>([])

  useEffect(()=>{
    setTimeout(()=>setLoading(false),800)
    const shuffled=[...MESSAGES].sort(()=>Math.random()-0.5).slice(0,6)
    setMessages(shuffled)
  },[])

  useEffect(()=>{
    if(loading||messages.length===0) return
    const t=setInterval(()=>setMsgIndex(i=>(i+1)%messages.length),4000)
    return ()=>clearInterval(t)
  },[loading,messages])

  const handleShare=()=>{
    const url=`${window.location.origin}?name=${encodeURIComponent(name)}`
    navigator.clipboard?.writeText(url)
    alert('Link copied! Share it with someone you love 💖')
  }

  const handleWhatsApp=()=>{
    const url=`${window.location.origin}?name=${encodeURIComponent(name)}`
    window.open(`https://wa.me/?text=${encodeURIComponent(`🌸 Bloom For You 💖 - A little world of happiness just for you: ${url}`)}`)
  }

  if(loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 z-20 relative">
      <motion.div className="text-7xl" animate={{rotate:360,scale:[1,1.3,1]}} transition={{duration:1.2,repeat:Infinity,ease:'easeInOut'}}>🌸</motion.div>
      <motion.p className="font-body text-white/50 text-sm tracking-widest uppercase" animate={{opacity:[0.3,1,0.3]}} transition={{duration:1.2,repeat:Infinity}}>
        blooming just for you...
      </motion.p>
    </div>
  )

  return (
    <motion.div className="min-h-screen relative flex flex-col items-center justify-center px-4 py-16 z-20 overflow-hidden"
      initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6}}>

      {/* Big pink radial bg */}
      <div className="fixed inset-0 pointer-events-none" style={{background:'radial-gradient(ellipse 90% 70% at 50% 50%,rgba(249,168,201,0.13) 0%,rgba(196,181,253,0.08) 45%,transparent 75%)'}} />

      {/* Corner flowers */}
      {FLOWER_GRID.map((f,i)=>(
        <motion.div key={i} className="fixed pointer-events-none select-none"
          style={{left:`${f.x}%`,top:`${f.y}%`,fontSize:f.size,filter:'drop-shadow(0 0 16px rgba(249,168,201,0.7))'}}
          initial={{scale:0,opacity:0,rotate:-30}}
          animate={{scale:[1,1.08,1],opacity:1,rotate:[0,5,-5,0]}}
          transition={{delay:f.delay,duration:0.8,scale:{duration:4,repeat:Infinity,ease:'easeInOut',delay:f.delay+1},rotate:{duration:5,repeat:Infinity,ease:'easeInOut',delay:f.delay}}}
        >
          {f.emoji}
        </motion.div>
      ))}

      {/* Main card */}
      <div className="relative z-30 flex flex-col items-center gap-7 max-w-lg w-full">

        {/* Greeting */}
        <motion.div className="w-full text-center px-8 py-8 rounded-3xl"
          style={{background:'rgba(255,255,255,0.05)',backdropFilter:'blur(24px)',border:'1px solid rgba(249,168,201,0.2)',boxShadow:'0 0 80px rgba(249,168,201,0.12),0 30px 80px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.08)'}}
          initial={{opacity:0,y:40,scale:0.92}} animate={{opacity:1,y:0,scale:1}}
          transition={{delay:0.4,duration:1,type:'spring',stiffness:60}}>
          <motion.div className="text-5xl mb-4" animate={{scale:[1,1.15,1],rotate:[0,10,-10,0]}} transition={{duration:3,repeat:Infinity,ease:'easeInOut'}}>🌸</motion.div>
          <p className="font-body text-white/40 text-xs tracking-[0.3em] uppercase mb-3">a little world just for</p>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-3 leading-tight" style={{textShadow:'0 0 60px rgba(249,168,201,0.6)'}}>
            Hey {name} 💖
          </h1>
          <p className="font-display text-2xl md:text-3xl" style={{color:'#fbbf72',textShadow:'0 0 40px rgba(251,191,114,0.5)'}}>
            This little world is just for you 🌸
          </p>
        </motion.div>

        {/* Rotating messages */}
        <motion.div className="w-full px-8 py-6 rounded-3xl text-center min-h-[100px] flex items-center justify-center"
          style={{background:'rgba(196,181,253,0.07)',backdropFilter:'blur(20px)',border:'1px solid rgba(196,181,253,0.15)',boxShadow:'0 10px 40px rgba(196,181,253,0.1)'}}
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.6}}>
          <AnimatePresence mode="wait">
            <motion.p key={msgIndex}
              className="font-display text-xl md:text-2xl text-white/90 leading-relaxed"
              style={{textShadow:'0 0 30px rgba(196,181,253,0.4)'}}
              initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15}}
              transition={{duration:0.6}}>
              {messages[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Share buttons */}
        <motion.div className="flex flex-col sm:flex-row gap-3 w-full" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.2}}>
          <button onClick={handleShare}
            className="flex-1 py-3 px-5 rounded-2xl text-sm font-body text-white/70 hover:text-white transition-all flex items-center justify-center gap-2 border border-white/10 hover:border-white/25"
            style={{background:'rgba(255,255,255,0.05)',backdropFilter:'blur(10px)'}}>
            💌 Copy your bloom link
          </button>
          <button onClick={handleWhatsApp}
            className="flex-1 py-3 px-5 rounded-2xl text-sm font-body text-white transition-all flex items-center justify-center gap-2"
            style={{background:'linear-gradient(135deg,#25d366,#128c7e)',boxShadow:'0 4px 20px rgba(37,211,102,0.3)'}}>
            📲 Share on WhatsApp
          </button>
        </motion.div>

        {/* Replay */}
        <motion.button onClick={onReplay}
          className="font-body text-white/30 hover:text-white/70 text-sm tracking-wide border border-white/08 hover:border-white/20 px-7 py-3 rounded-full transition-all"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.6}}
          whileHover={{scale:1.05}} whileTap={{scale:0.95}}>
          ↺ Bloom again for someone else
        </motion.button>
      </div>
    </motion.div>
  )
}
