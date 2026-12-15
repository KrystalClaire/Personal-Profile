import { useEffect, useRef } from 'react'

const CLICKABLE = 'a, button, summary, select, [role="button"]'
const TEXT_FIELD = 'input, textarea'

export default function Cursor({ onDark = false }) {
  const root = useRef(null)
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const el = root.current
    const html = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: 0, y: 0 }
    const trail = { x: 0, y: 0 }
    let started = false
    let frame

    html.classList.add('has-cursor')

    function raise() {
      try {
        if (el.matches(':popover-open')) el.hidePopover()
        el.showPopover()
      } catch (e) {}
    }
    raise()

    function onMove(e) {
      if (e.pointerType && e.pointerType !== 'mouse') return
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!started) {
        trail.x = mouse.x
        trail.y = mouse.y
        started = true
        el.dataset.visible = 'true'
      }
      dot.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
    }

    function loop() {
      const ease = reduceMotion ? 1 : 0.18
      trail.x += (mouse.x - trail.x) * ease
      trail.y += (mouse.y - trail.y) * ease
      ring.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)

    function onOver(e) {
      const target = e.target
      if (!(target instanceof Element)) return
      el.dataset.state = target.closest(TEXT_FIELD) ? 'text' : target.closest(CLICKABLE) ? 'link' : 'idle'
    }

    function onDown() { el.dataset.down = 'true' }
    function onUp() { delete el.dataset.down }
    function onLeave() { el.dataset.visible = 'false' }
    function onEnter() { if (started) el.dataset.visible = 'true' }

    const watcher = new MutationObserver(raise)
    watcher.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })

    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)
    html.addEventListener('mouseleave', onLeave)
    html.addEventListener('mouseenter', onEnter)

    return () => {
      cancelAnimationFrame(frame)
      watcher.disconnect()
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
      html.removeEventListener('mouseleave', onLeave)
      html.removeEventListener('mouseenter', onEnter)
      html.classList.remove('has-cursor')
      try { el.hidePopover() } catch (e) {}
    }
  }, [])

  return (
    <div ref={root} popover="manual" aria-hidden="true" className={`cursor-root ${onDark ? 'on-dark' : ''}`}>
      <div ref={ring} className="cursor-ring"><span className="cursor-ring-shape" /></div>
      <div ref={dot} className="cursor-dot"><span className="cursor-dot-shape" /></div>
    </div>
  )
}