import { useState } from 'react'
import useActiveSection from '../hooks/useActiveSection'

const links = ['home', 'about', 'projects', 'repos', 'contact']

export default function Navbar({ dark, onToggle }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(links)

  return (
    <header className="page-enter fixed inset-x-3 top-3 z-10 mx-auto max-w-4xl">
      <nav className="glow flex flex-wrap items-center justify-between gap-x-3 rounded-lg px-4 py-1 text-blue-950 dark:text-sky-100">
        <a href="#home" aria-label="KCA home">
          <svg viewBox="0 0 100 112" className="logo-svg w-11 drop-shadow-[0_0_8px_#38bdf8]">
            <polygon points="50,3 97,29 97,83 50,109 3,83 3,29" fill="rgb(56 189 248 / .25)" stroke="#7dd3fc" strokeWidth="4" />
            <polygon points="50,15 86,35 86,77 50,97 14,77 14,35" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <text x="50" y="66" textAnchor="middle" fill="currentColor" fontSize="27" fontWeight="800" className="font-display">KCA</text>
          </svg>
        </a>

        <div className="flex items-center gap-2 md:order-last">
          <button onClick={onToggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="icon-btn size-9 cursor-pointer rounded-md border border-sky-400/70 bg-sky-400/15">
            {dark ? '☀' : '☾'}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}
            className="icon-btn size-9 cursor-pointer rounded-md border border-sky-400/70 md:hidden">☰</button>
        </div>

        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col py-2 md:flex md:w-auto md:flex-row md:gap-3 md:py-0`}>
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} onClick={() => setOpen(false)} aria-current={active === l ? 'true' : undefined}
                className={`nav-link block border-b-2 px-3 py-1 text-sm font-semibold uppercase tracking-wide hover:text-sky-500 ${active === l ? 'border-sky-400' : 'border-transparent'}`}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}