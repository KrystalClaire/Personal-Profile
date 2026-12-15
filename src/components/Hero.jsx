import { profile } from '../data/content'
import HoloGlobe from './HoloGlobe'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="wrap grid min-h-screen items-center gap-10 pt-32 md:grid-cols-[1.1fr_1fr]">
        <div className="glow rounded-lg p-6 md:p-8">
          <p className="font-mono text-blue-700 dark:text-sky-300">&gt; Hello, I am</p>
          <h1 className="my-5 text-4xl font-extrabold uppercase md:text-5xl">{profile.name}</h1>
          <p className="text-lg text-blue-700 md:text-xl dark:text-sky-300">{profile.role}</p>
          <p className="mt-2 mb-10">{profile.tagline}</p>
          <a href="#projects" className="btn-hud">View projects</a>
        </div>
        <HoloGlobe />
      </div>
    </section>
  )
}