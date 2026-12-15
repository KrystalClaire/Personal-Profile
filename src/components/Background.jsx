import { useEffect, useRef, useState } from 'react'

export default function Background({ adaptive = false }) {
  const canvasRef = useRef(null)
  const [hasVideo, setHasVideo] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const streaks = Array.from({ length: 60 }, () => ({ angle: Math.random() * Math.PI * 2, offset: Math.random() }))
    let frame

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    function line(x1, y1, x2, y2) {
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }

    function draw(time) {
      const t = time / 1000
      const { width: w, height: h } = canvas
      const x = w / 2
      const y = h / 2

      const glow = ctx.createRadialGradient(x, y, 0, x, y, Math.max(w, h) * 0.6)
      glow.addColorStop(0, '#14528f')
      glow.addColorStop(0.55, '#0a2b55')
      glow.addColorStop(1, '#030b1a')
      ctx.globalAlpha = 1
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      ctx.strokeStyle = '#38bdf8'
      ctx.lineWidth = 1
      ctx.globalAlpha = 0.2
      for (let i = 0; i <= 8; i++) {
        line(x, y, (w * i) / 8, 0)
        line(x, y, (w * i) / 8, h)
        line(x, y, 0, (h * i) / 8)
        line(x, y, w, (h * i) / 8)
      }

      for (let i = 0; i < 8; i++) {
        const d = (t * 0.12 + i / 8) % 1
        const s = d * d * 1.1
        ctx.globalAlpha = d * 0.6
        ctx.strokeRect(x - s * x, y - s * y, s * w, s * h)
      }

      ctx.strokeStyle = '#bae6fd'
      const max = Math.hypot(x, y)
      streaks.forEach(({ angle, offset }) => {
        const d = (t * 0.3 + offset) % 1
        const near = d * d * max
        const far = near * 1.15 + 3
        ctx.globalAlpha = d * 0.8
        ctx.lineWidth = 1 + d * 1.5
        line(x + Math.cos(angle) * near, y + Math.sin(angle) * near, x + Math.cos(angle) * far, y + Math.sin(angle) * far)
      })

      frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#061a36]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {hasVideo && (
        <video src="./bg.mp4" autoPlay muted loop playsInline onError={() => setHasVideo(false)}
          className="absolute inset-0 h-full w-full object-cover" />
      )}
      {adaptive && <div className="absolute inset-0 bg-sky-50/80 transition-colors duration-500 dark:bg-transparent" />}
    </div>
  )
}   