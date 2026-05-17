'use client'
import { useEffect, useRef } from 'react'

const COLORS = ['#f9a8c9','#fda4af','#c4b5fd','#fbbf72','#e879f9','#fbcfe8','#f0abfc','#6ee7b7']
const FLOWERS = ['🌸','🌹','🌻','🌷','🌼','💮','🌺']

interface Particle {
  x:number;y:number;vx:number;vy:number;rot:number;vr:number;scale:number;vs:number;
  color:string;alpha:number;type:'petal'|'heart'|'star';size:number;life:number
}

export default function CanvasPetals({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const animRef = useRef<number>(0)
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let W = window.innerWidth, H = window.innerHeight
    canvas.width = W; canvas.height = H

    const resize = () => { W=window.innerWidth;H=window.innerHeight;canvas.width=W;canvas.height=H }
    window.addEventListener('resize',resize)

    const spawn = () => {
      if (!activeRef.current) return
      const count = 8
      for (let i=0;i<count;i++) {
        particles.current.push({
          x: Math.random()*W, y: -20,
          vx: (Math.random()-0.5)*2, vy: 1+Math.random()*3,
          rot: Math.random()*360, vr: (Math.random()-0.5)*4,
          scale: 0.5+Math.random()*1.2, vs: 0,
          color: COLORS[Math.floor(Math.random()*COLORS.length)],
          alpha: 0.7+Math.random()*0.3,
          type: Math.random()<0.6?'petal':Math.random()<0.5?'heart':'star',
          size: 8+Math.random()*16, life:1
        })
      }
    }

    const drawHeart = (ctx:CanvasRenderingContext2D,x:number,y:number,size:number,color:string,alpha:number)=>{
      ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=color
      ctx.beginPath()
      ctx.moveTo(x,y+size*0.3)
      ctx.bezierCurveTo(x,y-size*0.1,x-size*0.7,y-size*0.1,x-size*0.7,y+size*0.3)
      ctx.bezierCurveTo(x-size*0.7,y+size*0.7,x,y+size,x,y+size)
      ctx.bezierCurveTo(x,y+size,x+size*0.7,y+size*0.7,x+size*0.7,y+size*0.3)
      ctx.bezierCurveTo(x+size*0.7,y-size*0.1,x,y-size*0.1,x,y+size*0.3)
      ctx.fill();ctx.restore()
    }

    const drawPetal=(ctx:CanvasRenderingContext2D,x:number,y:number,size:number,color:string,alpha:number)=>{
      ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=color
      ctx.beginPath();ctx.ellipse(x,y,size*0.35,size*0.7,0,0,Math.PI*2)
      ctx.fill();ctx.restore()
    }

    const drawStar=(ctx:CanvasRenderingContext2D,x:number,y:number,size:number,color:string,alpha:number)=>{
      ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=color
      ctx.beginPath()
      for(let i=0;i<5;i++){
        const a=((i*72)-90)*Math.PI/180,b=((i*72+36)-90)*Math.PI/180
        if(i===0)ctx.moveTo(x+size*Math.cos(a),y+size*Math.sin(a))
        else ctx.lineTo(x+size*Math.cos(a),y+size*Math.sin(a))
        ctx.lineTo(x+size*0.4*Math.cos(b),y+size*0.4*Math.sin(b))
      }
      ctx.closePath();ctx.fill();ctx.restore()
    }

    let spawnTimer=0
    const loop=()=>{
      ctx.clearRect(0,0,W,H)
      spawnTimer++
      if(spawnTimer%3===0 && activeRef.current) spawn()

      particles.current=particles.current.filter(p=>p.y<H+60&&p.alpha>0.01)
      particles.current.forEach(p=>{
        p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr
        p.vx+=(Math.random()-0.5)*0.1
        ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180)
        if(p.type==='heart') drawHeart(ctx,0,-p.size/2,p.size*p.scale,p.color,p.alpha)
        else if(p.type==='petal') drawPetal(ctx,0,0,p.size*p.scale,p.color,p.alpha)
        else drawStar(ctx,0,0,p.size*p.scale*0.6,p.color,p.alpha)
        ctx.restore()
      })

      animRef.current=requestAnimationFrame(loop)
    }
    loop()
    return ()=>{ cancelAnimationFrame(animRef.current); window.removeEventListener('resize',resize) }
  },[])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10" style={{width:'100%',height:'100%'}} />
}
