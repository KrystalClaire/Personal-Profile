import { useEffect, useRef } from 'react'

const land = [
  '-70,-50 -45,-68 -10,-72 5,-60 -8,-50 8,-42 -5,-28 -18,-22 -16,-8 -28,-18 -42,-14 -36,-4 -24,4 -30,6 -48,-10 -58,-28',
  '-24,4 -8,0 12,10 30,20 24,34 14,40 8,58 -4,76 -8,60 -10,38 -26,20',
  '8,-78 30,-74 22,-60 12,-62',
  '52,-50 72,-42 66,-30 84,-22 89,0 70,4 56,-10 52,-26 64,-32 50,-38',
]

function Spin({ dur, reverse }) {
  return <animateTransform attributeName="transform" type="rotate" from={reverse ? 360 : 0} to={reverse ? 0 : 360} dur={dur} repeatCount="indefinite" />
}

export default function HoloGlobe() {
  const tilt = useRef(null)

  useEffect(() => {
    const canFollow = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canFollow || reduce) return
    const el = tilt.current
    function move(e) {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return (
    <div ref={tilt} className="tilt-wrap mx-auto w-full max-w-md">
      <svg viewBox="-160 -145 320 340" aria-hidden="true" className="w-full transition duration-500 ease-out hover:scale-105">
        <defs>
          <radialGradient id="sea" cx="40%" cy="35%">
            <stop offset="0" stopColor="#38bdf8" stopOpacity=".55" />
            <stop offset="1" stopColor="#0c4a8f" stopOpacity=".3" />
          </radialGradient>
          <radialGradient id="shade" cx="36%" cy="32%" r="78%">
            <stop offset="0" stopColor="#020817" stopOpacity="0" />
            <stop offset=".55" stopColor="#020817" stopOpacity="0" />
            <stop offset="1" stopColor="#020817" stopOpacity=".7" />
          </radialGradient>
          <radialGradient id="atmo" cx="50%" cy="50%" r="50%">
            <stop offset=".8" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset=".91" stopColor="#7dd3fc" stopOpacity=".5" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="spec" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#bae6fd" stopOpacity=".85" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <pattern id="dots" width="3" height="3" patternUnits="userSpaceOnUse">
            <rect width="3" height="3" fill="#7dd3fc" opacity=".45" />
            <circle cx="1.5" cy="1.5" r="1.1" fill="#e0f2fe" />
          </pattern>
          <clipPath id="ball"><circle r="90" /></clipPath>
        </defs>

        <polygon points="-18,155 18,155 70,60 -70,60" fill="url(#beam)" />

        <g className="holo-float drop-shadow-[0_0_8px_#38bdf8]" fill="none" stroke="#7dd3fc">
          <circle r="90" fill="url(#sea)" strokeWidth="1.5" />
          <g clipPath="url(#ball)">
            <g>
              {[0, 200].map((dx) => (
                <g key={dx} transform={`translate(${dx} 0)`}>
                  {land.map((p) => <polygon key={p} points={p} fill="url(#dots)" strokeWidth=".8" />)}
                </g>
              ))}
              <animateTransform attributeName="transform" type="translate" from="0 0" to="-200 0" dur="45s" repeatCount="indefinite" />
            </g>
            <circle r="90" fill="url(#shade)" stroke="none" />
            <ellipse cx="-32" cy="-42" rx="30" ry="14" transform="rotate(-30 -32 -42)" fill="url(#spec)" stroke="none" />
          </g>
          <circle r="104" fill="url(#atmo)" stroke="none" />
          {[22, 48, 72].map((rx) => <ellipse key={rx} rx={rx} ry="90" strokeWidth=".5" opacity=".45" />)}
          {[-60, -30, 0, 30, 60].map((y) => (
            <ellipse key={y} cy={y} rx={Math.sqrt(8100 - y * y)} ry="9" strokeWidth=".5" opacity=".45" />
          ))}
          <ellipse rx="125" ry="28" transform="rotate(-8)" />
          <circle r="108" strokeDasharray="90 30" opacity=".8"><Spin dur="20s" /></circle>
          <circle r="124" strokeWidth=".7" strokeDasharray="3 6" opacity=".7"><Spin dur="30s" reverse /></circle>
        </g>

        <g stroke="#7dd3fc" strokeWidth="1.5" className="drop-shadow-[0_0_10px_#38bdf8]">
          <polygon points="-105,162 -75,145 75,145 105,162 85,190 -85,190" fill="#0b2a55" />
          <polyline points="-105,162 -80,172 80,172 105,162" fill="none" />
          <ellipse cy="155" rx="40" ry="7" fill="#e0f2fe" />
        </g>
        <text y="187" textAnchor="middle" fill="#e0f2fe" fontSize="13" letterSpacing="2" className="font-display">TECH FUTURE</text>
      </svg>
    </div>
  )
}