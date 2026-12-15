import { useEffect, useState } from 'react'
import Background from './Background'

const particles = Array.from({ length: 30 }, (_, i) => ({
  left: `${20 + ((i * 37) % 60)}%`,
  size: 2 + (i % 3),
  animationDelay: `${(i % 10) * -0.4}s`,
  animationDuration: `${3 + (i % 4)}s`,
}))

const holoStyle = `
.holo { position: relative; aspect-ratio: 1; width: min(100%, 66vh, 540px); min-width: 300px; margin: 0 auto;
  animation: holo-open 2s both, hover 5s 2s ease-in-out infinite; }
.holo::before { content: ""; position: absolute; inset: 6%; border-radius: 50%;
  background: repeating-linear-gradient(transparent 0 3px, rgb(125 211 252 / .14) 3px 4px),
    radial-gradient(circle, rgb(14 116 200 / .65), rgb(8 47 90 / .25) 65%, transparent 72%); }
.rings { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; stroke: #7dd3fc;
  filter: drop-shadow(0 0 6px #38bdf8); }
.core { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
.num { line-height: 1; text-shadow: -2px 0 rgb(34 211 238 / .8), 2px 0 rgb(99 102 241 / .8), 0 0 20px #38bdf8; animation: glitch 3s infinite; }
.label { position: absolute; top: 64%; left: 0; right: 0; text-align: center; }
.kca { width: 34%; filter: drop-shadow(0 0 10px #38bdf8); animation: glitch 3s infinite; }
.ready { color: #e0f2fe; letter-spacing: .25em; text-shadow: 0 0 10px #38bdf8; }
.enter { border: 1px solid #7dd3fc; padding: 10px 34px; letter-spacing: .35em; color: #e0f2fe; background: rgb(56 189 248 / .14);
  clip-path: polygon(10% 0, 100% 0, 100% 65%, 90% 100%, 0 100%, 0 35%); text-shadow: 0 0 10px #38bdf8;
  box-shadow: inset 0 0 18px rgb(125 211 252 / .7); cursor: pointer;
  transition: background-color .3s ease, color .3s ease, text-shadow .3s ease, box-shadow .3s ease, scale .3s ease; }
.enter:hover, .enter:focus-visible { background: #7dd3fc; color: #020817; text-shadow: none; scale: 1.08;
  box-shadow: inset 0 0 18px rgb(255 255 255 / .6); }
.enter:active { scale: .96; }
.beam { position: relative; height: 13vh; margin-top: -5vh; pointer-events: none;
  background: repeating-linear-gradient(90deg, transparent 0 14px, rgb(186 230 253 / .12) 14px 17px),
    linear-gradient(to top, rgb(125 211 252 / .7), rgb(56 189 248 / .05));
  clip-path: polygon(8% 0, 92% 0, 60% 100%, 40% 100%); mix-blend-mode: screen; animation: flicker 4s infinite; }
.dot { position: absolute; bottom: 0; border-radius: 50%; background: #e0f2fe; box-shadow: 0 0 8px #38bdf8;
  animation: rise linear infinite; }
.projector { display: block; width: min(70%, 320px); margin: -26px auto 0; position: relative; fill: none; stroke: #7dd3fc;
  overflow: visible; filter: drop-shadow(0 0 8px #38bdf8); animation: flicker 4s infinite; }
@keyframes holo-open {
  0%, 10% { opacity: 0; transform: scale(1, .02); }
  18% { opacity: 1; transform: scale(.7, .02); }
  26% { opacity: 0; transform: scale(.7, .02); }
  40% { opacity: 1; transform: scale(1, .02); }
  65% { opacity: 1; transform: scale(1, 1); }
  72% { opacity: .15; }
  80% { opacity: 1; }
  88% { opacity: .3; }
  100% { opacity: 1; transform: scale(1, 1); }
}
@keyframes hover { 50% { translate: 0 -8px; } }
@keyframes glitch { 0%, 92%, 100% { translate: 0; } 94% { translate: -4px 0; } 97% { translate: 3px 0; } }
@keyframes flicker { 0%, 48%, 52%, 100% { opacity: 1; } 50% { opacity: .45; } }
@keyframes rise { from { transform: translateY(0); opacity: 1; } to { transform: translateY(-38vh); opacity: 0; } }
`

export default function Loader({ onEnter }) {
  const [percent, setPercent] = useState(1)

  useEffect(() => {
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => setPercent((p) => Math.min(p + 1, 100)), 45)
    }, 2000)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-4 text-white">
      <style>{holoStyle}</style>
      <Background />

      <div className="w-full max-w-xl">
        <div className="holo">
          <svg aria-hidden="true" viewBox="-100 -100 200 200" className="rings">
            <circle r="97" strokeWidth=".5" strokeDasharray="2 5">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="30s" repeatCount="indefinite" />
            </circle>
            <circle r="91" strokeWidth="2" strokeDasharray="90 30 20 30">
              <animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="12s" repeatCount="indefinite" />
            </circle>
            <circle r="83" strokeWidth=".6" opacity=".5" />
            <circle r="78" strokeWidth="3" stroke="#e0f2fe" pathLength="100" strokeDasharray={`${percent} 100`} transform="rotate(-90)" />
            <circle r="72" strokeWidth=".8" strokeDasharray="30 12">
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite" />
            </circle>
          </svg>

          <div className="core">
            {percent < 100 ? (
              <>
                <p role="progressbar" aria-valuenow={percent} className="num font-display text-6xl font-extrabold">{percent}%</p>
                <p className="label font-mono text-xs tracking-[0.3em] text-sky-200">LOADING</p>
              </>
            ) : (
              <>
                <svg viewBox="0 0 120 104" role="img" aria-label="KCA" className="kca">
                  <polygon points="30,2 90,2 118,52 90,102 30,102 2,52" fill="rgb(56 189 248 / .14)" stroke="#e0f2fe" strokeWidth="2" />
                  <polygon points="35,11 85,11 108,52 85,93 35,93 12,52" fill="none" stroke="#38bdf8" strokeDasharray="14 6" />
                  <text x="60" y="63" textAnchor="middle" fill="#e0f2fe" fontSize="30" fontWeight="800" className="font-display">KCA</text>
                </svg>
                <p className="ready font-mono text-xs">SYSTEM READY</p>
                <button onClick={onEnter} className="enter font-display text-sm">ENTER</button>
              </>
            )}
          </div>
        </div>

        <div aria-hidden="true" className="beam">
          {particles.map((style, i) => (
            <span key={i} className="dot" style={{ ...style, width: style.size, height: style.size }} />
          ))}
        </div>

        <svg aria-hidden="true" viewBox="0 0 300 100" className="projector">
          <defs>
            <radialGradient id="glow">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".35" stopColor="#38bdf8" stopOpacity=".8" />
              <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="150" cy="30" rx="90" ry="17" fill="url(#glow)" stroke="none">
            <animate attributeName="opacity" values="1;.55;1" dur="2s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx="150" cy="30" rx="110" ry="20" strokeWidth="2" />
          <ellipse cx="150" cy="32" rx="142" ry="28" strokeWidth="1.5" strokeDasharray="24 10">
            <animate attributeName="stroke-dashoffset" from="0" to="340" dur="8s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx="150" cy="48" rx="132" ry="28" strokeWidth=".8" opacity=".7" strokeDasharray="4 6">
            <animate attributeName="stroke-dashoffset" from="200" to="0" dur="10s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx="150" cy="62" rx="110" ry="24" strokeWidth="2.5" opacity=".5" strokeDasharray="60 30">
            <animate attributeName="stroke-dashoffset" from="0" to="360" dur="6s" repeatCount="indefinite" />
          </ellipse>
          <path d="M8 32v18M292 32v18M60 50v18M240 50v18M150 60v26" strokeWidth="1" opacity=".6" />
        </svg>
      </div>
    </div>
  )
}