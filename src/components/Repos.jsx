import { useEffect, useState } from 'react'
import { profile, repoNotes } from '../data/content'

const missing = profile.github === 'YOUR_USERNAME'

export default function Repos() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(!missing)
  const [error, setError] = useState('')

  useEffect(() => {
    if (missing) return
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(`https://api.github.com/users/${profile.github}/repos?per_page=100`)
        if (res.status === 404) throw new Error(`user "${profile.github}" was not found, check the username in src/data/content.js`)
        if (res.status === 403) throw new Error('GitHub is limiting requests right now')
        if (!res.ok) throw new Error(`GitHub returned ${res.status}`)
        const data = await res.json()
        const names = Object.keys(repoNotes)
        const picked = names.map((n) => data.find((r) => r.name === n)).filter(Boolean)
        if (!cancelled) setRepos(picked)
      } catch (e) {
        if (!cancelled) {
          setRepos([])
          setError(e.message)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [profile.github])

  return (
    <section id="repos" className="wrap">
      <h2>Latest on GitHub</h2>
      {missing && <p>Add your GitHub username in src/data/content.js to show your repositories.</p>}
      {loading && <p>Loading repositories...</p>}
      {error && <p role="alert" className="mb-4">Could not load repositories ({error}). Please try again later.</p>}
      <ul className="grid gap-3 sm:grid-cols-2">
        {repos.map(({ id, name, html_url }) => (
          <li key={id} className="lift">
            <a href={html_url} className="link-fx font-semibold underline">{name}</a>
            <p className="text-sm">{repoNotes[name]}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}