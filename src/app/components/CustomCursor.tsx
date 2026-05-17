'use client'
import { useEffect, useRef } from 'react'

const COLORS = ['#f9a8c9','#c4b5fd','#fbbf72','#fda4af','#fff','#e879f9']

export default function CustomCursor() {
  const glowRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = e.clientX, y = e.clientY
      if (glowRef.current) { glowRef.current.style.left = x+'px'; glowRef.current.style.top = y+'px' }
      if (dotRef.current) { dotRef.current.style.left = x+'px'; dotRef.current.style.top = y+'px' }
      if (!containerRef.current) return
      const color = COLORS[Math.floor(Math.random()*COLORS.length)]
      const size = 4 + Math.random() * 8
      const el = document.createElement('div')
      el.style.cssText = `position:fixed;pointer-events:none;z-index:9998;width:${size}px;height:${size}px;border-radius:50%;background:${color};left:${x+(Math.random()-0.5)*24}px;top:${y+(Math.random()-0.5)*24}px;box-shadow:0 0 8px ${color};`
      containerRef.current.appendChild(el)
      let op=1,vy=-1.5-Math.random()*2,vx=(Math.random()-0.5)*3
      const frame=()=>{op-=0.045;el.style.opacity=String(Math.max(0,op));el.style.left=(parseFloat(el.style.left)+vx)+'px';el.style.top=(parseFloat(el.style.top)+vy)+'px';if(op>0)requestAnimationFrame(frame);else el.remove()}
      requestAnimationFrame(frame)
    }
    window.addEventListener('mousemove',onMove)
    return ()=>window.removeEventListener('mousemove',onMove)
  },[])

  return (
    <>
      <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[9998]" />
      <div ref={glowRef} style={{width:50,height:50,position:'fixed',pointerEvents:'none',zIndex:9999,borderRadius:'50%',background:'radial-gradient(circle,rgba(249,168,201,0.7) 0%,transparent 70%)',transform:'translate(-50%,-50%)',mixBlendMode:'screen'}} />
      <div ref={dotRef} style={{width:7,height:7,borderRadius:'50%',position:'fixed',pointerEvents:'none',zIndex:9999,background:'#f9a8c9',transform:'translate(-50%,-50%)',boxShadow:'0 0 8px #f9a8c9'}} />
    </>
  )
}
