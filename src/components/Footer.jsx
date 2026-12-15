import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="page-enter wrap flex flex-wrap gap-4 border-t border-slate-300 py-8 dark:border-slate-700">
      <p className="mr-auto">© {new Date().getFullYear()} {profile.name}</p>
      <a href={`https://github.com/${profile.github}`} className="link-fx underline">GitHub</a>
      <a href={profile.linkedin} className="link-fx underline">LinkedIn</a>
    </footer>
  )
}