'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const EMOJIS=['🌸','🌹','🌻','🌷','🌼','💮','🌺','💖','💗','💝','✨','💫','🌈','🦋','🍀']

interface Item { id:number; emoji:string; x:number; size:number; delay:number; duration:number; xDrift:number }

export default function FloatingEmojis() {
  const [items,setItems]=useState<Item[]>([])
  useEffect(()=>{
    setItems(Array.from({length:40},(_,i)=>({
      id:i, emoji:EMOJIS[Math.floor(Math.random()*EMOJIS.length)],
      x:Math.random()*100, size:16+Math.random()*28,
      delay:Math.random()*8, duration:7+Math.random()*10,
      xDrift:(Math.random()-0.5)*120,
    })))
  },[])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {items.map(item=>(
        <motion.div key={item.id}
          style={{position:'absolute',left:`${item.x}%`,fontSize:item.size,top:'-60px',filter:'drop-shadow(0 0 8px rgba(249,168,201,0.8))'}}
          animate={{y:['0px','110vh'],x:[0,item.xDrift,item.xDrift*0.3,0],rotate:[0,360],opacity:[0,1,1,0]}}
          transition={{delay:item.delay,duration:item.duration,repeat:Infinity,ease:'linear'}}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  )
}
