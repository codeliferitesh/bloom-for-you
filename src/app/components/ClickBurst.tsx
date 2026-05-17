'use client'
import { useEffect, useRef } from 'react'

const COLORS=['#f9a8c9','#c4b5fd','#fbbf72','#fda4af','#e879f9','#fff']

export default function ClickBurst() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(()=>{
    const burst=(e:MouseEvent)=>{
      if(!containerRef.current) return
      for(let i=0;i<18;i++){
        const el=document.createElement('div')
        const color=COLORS[Math.floor(Math.random()*COLORS.length)]
        const size=6+Math.random()*14
        const angle=Math.random()*Math.PI*2
        const speed=80+Math.random()*160
        el.style.cssText=`position:fixed;pointer-events:none;width:${size}px;height:${size}px;border-radius:50%;background:${color};left:${e.clientX}px;top:${e.clientY}px;box-shadow:0 0 12px ${color};transform:translate(-50%,-50%);z-index:9990;`
        containerRef.current.appendChild(el)
        const tx=Math.cos(angle)*speed,ty=Math.sin(angle)*speed
        el.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${tx}px),calc(-50% + ${ty}px)) scale(0)`,opacity:0}],{duration:700+Math.random()*400,easing:'cubic-bezier(0,0,0.2,1)',fill:'forwards'}).onfinish=()=>el.remove()
      }
      // emoji burst
      const emojis=['🌸','💖','✨','🌹','🌷','💫']
      for(let i=0;i<5;i++){
        const el=document.createElement('div')
        el.textContent=emojis[Math.floor(Math.random()*emojis.length)]
        const angle=Math.random()*Math.PI*2
        const speed=60+Math.random()*100
        el.style.cssText=`position:fixed;pointer-events:none;font-size:${18+Math.random()*14}px;left:${e.clientX}px;top:${e.clientY}px;transform:translate(-50%,-50%);z-index:9991;`
        containerRef.current.appendChild(el)
        const tx=Math.cos(angle)*speed,ty=Math.sin(angle)*speed
        el.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${tx}px),calc(-50% + ${ty}px)) scale(0.5)`,opacity:0}],{duration:800,easing:'ease-out',fill:'forwards'}).onfinish=()=>el.remove()
      }
    }
    window.addEventListener('click',burst)
    return ()=>window.removeEventListener('click',burst)
  },[])

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[9990]" />
}
