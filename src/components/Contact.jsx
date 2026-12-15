import { useState } from 'react'
import { profile } from '../data/content'

const empty = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  function submit(e) {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (form.message.trim().length < 10) next.message = 'Write at least 10 characters.'
    setErrors(next)
    if (Object.keys(next).length) return
    const body = encodeURIComponent(`${form.message}\n\nFrom ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=Portfolio message&body=${body}`
  }

  return (
    <section id="contact" className="wrap">
      <h2>Contact me</h2>
      <form onSubmit={submit} noValidate className="max-w-lg space-y-4">
        {Object.keys(empty).map((key) => {
          const Tag = key === 'message' ? 'textarea' : 'input'
          return (
            <label key={key} className="block capitalize">
              {key}
              <Tag className="field" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              {errors[key] && <span className="text-sm text-red-600 normal-case dark:text-red-400">{errors[key]}</span>}
            </label>
          )
        })}
        <button className="btn">Open email draft</button>
      </form>
    </section>
  )
}