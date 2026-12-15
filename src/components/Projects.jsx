import { useEffect, useMemo, useRef, useState } from 'react'
import { projects } from '../data/content'
import ProjectCard from './ProjectCard'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

const holoStyle = `
.holo::backdrop { background: rgb(1 4 12 / .94); }
.holo[open]::backdrop { animation: holo-fade .4s ease both; }
.holo-panel { background: rgb(14 60 100 / .45); border: 1px solid #7dd3fc; box-shadow: 0 0 25px rgb(56 189 248 / .5);
  animation: holo-in .6s ease-out both; }
.holo-globe { animation: holo-turn 8s linear infinite; }
@media (min-width: 768px) {
  .holo-left { transform: perspective(800px) rotateY(22deg); }
  .holo-right { transform: perspective(800px) rotateY(-22deg); }
}
@keyframes holo-in { from { opacity: 0; scale: .6; } }
@keyframes holo-fade { from { opacity: 0; } }
@keyframes holo-turn { to { background-position: 190px 0, 0 0, 0 0; } }
@media (prefers-reduced-motion: reduce) { .holo-panel, .holo-globe, .holo[open]::backdrop { animation: none; } }
`

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)

  const visible = useMemo(() => projects.filter((p) =>
    (category === 'All' || p.category === category) &&
    `${p.title} ${p.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  ), [category, query])

  useEffect(() => { if (selected) dialog.current.showModal() }, [selected])

  function closeOnBackdrop(e) {
    if (e.target === dialog.current) dialog.current.close()
  }

  return (
    <section id="projects" className="wrap">
      <style>{holoStyle}</style>
      <h2>Best of my work</h2>
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category}
            className={c === category ? 'btn' : 'cat-btn rounded-md border px-6 py-3 text-sm uppercase'}>{c}</button>
        ))}
        <input className="field sm:ml-auto sm:w-60" aria-label="Search projects" placeholder="Search title or tag"
          value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {visible.length === 0 && <p>No projects match. Try another search or choose All.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map(({ id, ...p }) => <ProjectCard key={id} {...p} onView={() => setSelected(p)} />)}
      </div>

      <dialog ref={dialog} onClose={() => setSelected(null)} onClick={closeOnBackdrop}
        className="holo m-auto w-[95%] max-w-5xl bg-transparent p-4 text-white">
        {selected && (
          <>
            <div className="grid items-center gap-6 md:grid-cols-3">
              <div className="holo-panel holo-left min-h-56 rounded p-5">
                <p className="font-mono text-xs text-sky-300">&gt; project_info</p>
                <h3 className="my-2 font-display text-2xl uppercase">{selected.title}</h3>
                <p>{selected.description}</p>
              </div>
              <div aria-hidden="true" className="hidden flex-col items-center md:flex">
                <div className="globe holo-globe size-52" />
                <div className="mt-8 h-3 w-48 rounded-[50%] bg-sky-400 opacity-50 blur-md" />
              </div>
              <div className="holo-panel holo-right min-h-56 rounded p-5">
                <p className="font-mono text-xs text-sky-300">&gt; tech_stack</p>
                <ul className="my-3 flex flex-wrap gap-2 text-sm">
                  {selected.tags.map((t) => <li key={t} className="tag border border-sky-300 px-3 py-1">{t}</li>)}
                </ul>
                <a href={selected.link} target="_blank" rel="noreferrer" className="btn">Open project</a>
              </div>
            </div>
            <div className="mt-8 text-center">
              <button onClick={() => dialog.current.close()} className="hud-close border border-sky-300 px-6 py-2 font-mono text-sm">[ close ]</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}