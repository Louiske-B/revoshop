import { useState } from 'react'
import Reveal from '../components/Reveal'
import SocialLinks from '../components/SocialLinks'

const EMPTY = { name: '', email: '', message: '' }

const validate = (v) => {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

/** Demo contact form — validated locally, then discarded. Nothing is stored or sent. */
export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
    setSent(false)
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setValues(EMPTY)
    setSent(true)
  }

  const Err = ({ id }) =>
    errors[id] ? (
      <p id={`${id}-err`} role="alert" className="mt-2 text-xs uppercase tracking-[0.15em] text-white">{errors[id]}</p>
    ) : null

  return (
    <div className="container-revo pb-32 pt-40 md:pt-52">
      <Reveal className="mb-16 md:mb-24">
        <p className="eyebrow mb-5">Get in touch</p>
        <h1 className="font-display-tight text-5xl font-light uppercase leading-none sm:text-7xl xl:text-9xl">Contact</h1>
      </Reveal>

      <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-28">
        <Reveal>
          <form onSubmit={submit} noValidate className="space-y-10" aria-label="Contact form (demo)">
            <div>
              <label htmlFor="name" className="eyebrow">Name</label>
              <input id="name" value={values.name} onChange={change('name')} autoComplete="off" className="field mt-2" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
              <Err id="name" />
            </div>
            <div>
              <label htmlFor="email" className="eyebrow">Email</label>
              <input id="email" type="email" value={values.email} onChange={change('email')} autoComplete="off" className="field mt-2" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
              <Err id="email" />
            </div>
            <div>
              <label htmlFor="message" className="eyebrow">Message</label>
              <textarea id="message" rows={5} value={values.message} onChange={change('message')} className="field mt-2 resize-none" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
              <Err id="message" />
            </div>
            <button type="submit" className="btn-solid">Send message</button>
            <div role="status" aria-live="polite">
              {sent && (
                <p className="border border-white/20 p-5 text-sm leading-relaxed text-white/80">
                  <span className="mb-1 block font-display text-[11px] uppercase tracking-[0.22em] text-revo-silver">Demo form</span>
                  This is a demo — nothing was sent and no data was stored.
                </p>
              )}
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="space-y-12">
          <div>
            <p className="eyebrow mb-4">Follow</p>
            <SocialLinks />
          </div>
          <div>
            <p className="eyebrow mb-4">The brand</p>
            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              REVO® is a concept brand. This form and every link on this site are placeholders — no messages are delivered and no personal data is collected.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
