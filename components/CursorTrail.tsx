'use client'

import { useEffect, useRef } from 'react'

interface TrailPoint {
  x: number
  y: number
  opacity: number
}

const CursorTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const trailRef = useRef<TrailPoint[]>([])
  const animationFrameRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const drawTrail = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      trailRef.current.forEach((point, index) => {
        const gradient = ctx.createRadialGradient(
          point.x, point.y, 0,
          point.x, point.y, 20
        )
        gradient.addColorStop(0, `rgba(99, 102, 241, ${point.opacity})`)
        gradient.addColorStop(1, `rgba(139, 92, 246, 0)`)
        
        ctx.beginPath()
        ctx.arc(point.x, point.y, 15, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
        
        // Fade out
        point.opacity *= 0.95
      })

      // Remove faded points
      trailRef.current = trailRef.current.filter(point => point.opacity > 0.01)
      
      animationFrameRef.current = requestAnimationFrame(drawTrail)
    }

    const handleMouseMove = (e: MouseEvent) => {
      trailRef.current.push({
        x: e.clientX,
        y: e.clientY,
        opacity: 0.5
      })

      // Limit trail length
      if (trailRef.current.length > 20) {
        trailRef.current.shift()
      }
    }

    resizeCanvas()
    drawTrail()

    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 no-print"
      style={{ background: 'transparent' }}
    />
  )
}

export default CursorTrail