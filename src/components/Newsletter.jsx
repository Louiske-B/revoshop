import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

const valid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

/** Demo newsletter — the address is validated, then discarded. Nothing is stored or sent. */
export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | error | done

  const submit = (e) => {
    e.preventDefault()
    if (!valid(email)) return setState('error')
    setEmail('')
    setState('done')
  }

  return (
    <section className="border-t border-white/10 py-28 md:py-40" aria-labelledby="nl-title">
      <div className="container-revo grid gap-12 md:grid-cols-2 md:items-end">
        <Reveal>
          <p className="eyebrow mb-6">Newsletter</p>
          <h2 id="nl-title" className="font-display-tight text-4xl font-light uppercase leading-[1.05] md:text-6xl">
            Join the <br />
            movement.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">First access to future drops, studio notes and everything REVO® — once the brand goes beyond the concept.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="max-w-xl">
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
              <input
                id="nl-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (state !== 'idle') setState('idle')
                }}
                placeholder="Your email"
                autoComplete="off"
                aria-invalid={state === 'error'}
                className="field flex-1"
              />
              <button type="submit" className="btn-solid shrink-0">
                Join the movement <ArrowRight size={14} />
              </button>
            </div>
            <p className="mt-4 min-h-[1.25rem] text-xs uppercase tracking-[0.18em]" role="status">
              {state === 'error' && <span className="text-white">Enter a valid email address.</span>}
              {state === 'done' && <span className="text-revo-silver">Demo — no data stored.</span>}
              {state === 'idle' && <span className="text-white/35">Demo form · nothing is saved or sent</span>}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
