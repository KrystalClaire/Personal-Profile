import { profile, skills } from '../data/content'
import { areas } from '../data/highlights'

export default function About() {
  return (
    <>
      <div className="bg-neutral-950 text-white">
        <ul className="wrap grid gap-8 py-10 md:grid-cols-3">
          {areas.map(({ title, text }) => (
            <li key={title} className="lift group">
              <h3 className="text-lg font-semibold uppercase transition-colors duration-300 group-hover:text-sky-300">{title}</h3>
              <p className="mt-1 text-sm text-stone-300">{text}</p>
            </li>
          ))}
        </ul>
      </div>
      <section id="about" className="bg-stone-300 dark:bg-neutral-800">
        <div className="wrap py-20">
          <h2 className="!mb-4 !text-6xl leading-none">About<br />me</h2>
          <p className="max-w-md">{profile.about}</p>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm uppercase">
            {skills.map((s) => <li key={s} className="tag border border-current px-3 py-1">{s}</li>)}
          </ul>
        </div>
      </section>
    </>
  )
}