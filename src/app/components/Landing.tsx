'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'

const BG_FLOWERS=[
  {emoji:'🌸',x:8,y:12,size:40,delay:0},{emoji:'🌹',x:82,y:8,size:36,delay:0.3},
  {emoji:'🌻',x:4,y:72,size:44,delay:0.6},{emoji:'🌷',x:85,y:68,size:38,delay:0.4},
  {emoji:'🌼',x:44,y:3,size:32,delay:0.8},{emoji:'💮',x:50,y:88,size:36,delay:1.0},
  {emoji:'🌺',x:18,y:42,size:30,delay:1.1},{emoji:'🌸',x:76,y:40,size:34,delay:0.7},
]

interface Props { onSubmit:(name:string)=>void }

export default function Landing({ onSubmit }: Props) {
  const [name,setName]=useState('')

  return (
    <motion.div className="flex flex-col items-center justify-center min-h-screen px-4 relative z-20"
      exit={{opacity:0,scale:0.9,filter:'blur(12px)'}} transition={{duration:0.7}}>

      {/* Animated bg orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[
          {w:600,h:600,t:'5%',l:'10%',c:'rgba(249,168,201,0.10)',dur:14,dx:25},
          {w:500,h:500,b:'10%',r:'5%',c:'rgba(196,181,253,0.08)',dur:18,dy:-35},
          {w:400,h:400,t:'45%',r:'20%',c:'rgba(110,231,183,0.07)',dur:12,dx:-20},
          {w:350,h:350,b:'25%',l:'15%',c:'rgba(251,191,114,0.07)',dur:16,dy:20},
        ].map((o,i)=>(
          <motion.div key={i} className="absolute rounded-full"
            style={{width:o.w,height:o.h,...(o.t&&{top:o.t}),...(o.b&&{bottom:(o as any).b}),...(o.l&&{left:o.l}),...(o.r&&{right:(o as any).r}),background:`radial-gradient(circle,${o.c} 0%,transparent 70%)`}}
            animate={o.dx?{x:[0,o.dx,0],scale:[1,1.12,1]}:{y:[0,(o as any).dy,0],scale:[1,1.15,1]}}
            transition={{duration:o.dur,repeat:Infinity,ease:'easeInOut',delay:i*1.5}}
          />
        ))}
      </div>

      {/* Background emoji flowers */}
      {BG_FLOWERS.map((f,i)=>(
        <motion.div key={i} className="fixed pointer-events-none select-none"
          style={{left:`${f.x}%`,top:`${f.y}%`,fontSize:f.size,filter:'drop-shadow(0 0 10px rgba(249,168,201,0.5))',opacity:0.5}}
          animate={{rotate:[0,8,-8,0],scale:[1,1.1,1],opacity:[0.4,0.65,0.4]}}
          transition={{delay:f.delay,duration:4+i,repeat:Infinity,ease:'easeInOut'}}>
          {f.emoji}
        </motion.div>
      ))}

      {/* Card */}
      <motion.div className="relative w-full max-w-md flex flex-col items-center gap-8 px-10 py-14"
        style={{background:'rgba(255,255,255,0.04)',backdropFilter:'blur(24px)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:28,boxShadow:'0 0 100px rgba(249,168,201,0.08),0 40px 100px rgba(0,0,0,0.45),inset 0 1px 0 rgba(255,255,255,0.06)'}}
        initial={{opacity:0,y:50,scale:0.92}} animate={{opacity:1,y:0,scale:1}}
        transition={{duration:1,ease:[0.22,1,0.36,1]}}>

        <motion.div className="text-6xl" animate={{rotate:[0,12,-12,0],scale:[1,1.15,1]}} transition={{duration:5,repeat:Infinity,ease:'easeInOut'}}>🌸</motion.div>

        <div className="text-center">
          <motion.h1 className="font-display text-5xl text-white mb-3" style={{textShadow:'0 0 60px rgba(249,168,201,0.5)'}}
            initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3,duration:0.8}}>
            Bloom For You
          </motion.h1>
          <motion.p className="font-body text-white/45 text-sm tracking-wide"
            initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}>
            a burst of happiness, just for you 💖
          </motion.p>
        </div>

        <motion.input type="text" placeholder="What's your name, beautiful?" value={name}
          onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==='Enter'&&name.trim()&&onSubmit(name.trim())}
          maxLength={30} className="w-full rounded-2xl px-6 py-4 text-white placeholder-white/25 text-lg font-body transition-all duration-300"
          style={{background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.1)',caretColor:'#f9a8c9',outline:'none'}}
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.7}}
          onFocus={e=>{e.target.style.boxShadow='0 0 0 2px rgba(249,168,201,0.4),0 0 50px rgba(249,168,201,0.12)'}}
          onBlur={e=>{e.target.style.boxShadow='none'}}
        />

        <motion.button onClick={()=>name.trim()&&onSubmit(name.trim())} disabled={!name.trim()}
          className="w-full py-4 px-6 rounded-2xl text-lg font-body font-semibold tracking-wide relative overflow-hidden disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
          style={{background:'linear-gradient(135deg,#f9a8c9 0%,#e879f9 45%,#c4b5fd 100%)',color:'#1a0f2e',boxShadow:name.trim()?'0 0 40px rgba(249,168,201,0.45),0 0 80px rgba(232,121,249,0.15),0 12px 40px rgba(0,0,0,0.3)':'none'}}
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.9}}
          whileHover={name.trim()?{scale:1.04,boxShadow:'0 0 60px rgba(249,168,201,0.65),0 0 120px rgba(232,121,249,0.25),0 16px 50px rgba(0,0,0,0.3)'}:{}}
          whileTap={name.trim()?{scale:0.97}:{}}>
          Make me smile 💖
        </motion.button>

        <motion.p className="text-white/20 text-xs font-body tracking-wide" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}}>
          press Enter or click ✨
        </motion.p>
      </motion.div>
    </motion.div>
  )
}
