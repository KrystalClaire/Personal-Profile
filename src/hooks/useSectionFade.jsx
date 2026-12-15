import { useEffect } from 'react'

export default function useSectionFade(active) {
  useEffect(() => {
    if (!active) return
    const html = document.documentElement
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sections = [...document.querySelectorAll('main > *')]
    let observer = null

    function start() {
      if (query.matches || !('IntersectionObserver' in window)) return
      html.classList.add('fade-ready')
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.target.classList.toggle('in-view', entry.isIntersecting))
      }, { threshold: 0.1 })
      sections.forEach((el) => observer.observe(el))
    }

    function stop() {
      if (observer) observer.disconnect()
      observer = null
      html.classList.remove('fade-ready')
      sections.forEach((el) => el.classList.remove('in-view'))
    }

    function onChange() {
      stop()
      start()
    }

    start()
    query.addEventListener('change', onChange)
    return () => {
      query.removeEventListener('change', onChange)
      stop()
    }
  }, [active])
}