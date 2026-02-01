import React, { useState } from 'react'
import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    goal: '',
    timeline: '',
    budget: '',
    consent: false,
  })
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const validate = () => {
    const errors = []
    if (!form.name.trim()) errors.push('Name is required.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.push('Valid work email is required.')
    if (!form.goal.trim()) errors.push('Project goal is required.')
    if (!form.timeline.trim()) errors.push('Timeline is required.')
    if (!form.consent) errors.push('Consent is required.')
    return errors
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errors = validate()
    if (errors.length) {
      setStatus({ state: 'error', message: errors[0] })
      return
    }
    try {
      setStatus({ state: 'loading', message: '' })
      const res = await fetch('https://httpbin.org/post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Submission failed')
      setStatus({ state: 'success', message: "Thanks—your request is in. We'll reply within one business day." })
      setForm({ name: '', email: '', company: '', goal: '', timeline: '', budget: '', consent: false })
    } catch (err) {
      setStatus({ state: 'error', message: 'Something went wrong. Please try again.' })
    }
  }

  return (
    <Section
      id="contact"
      title="Tell us about your project"
      subtitle="Share your goals and constraints. We’ll respond within one business day."
    >
      <form onSubmit={onSubmit} noValidate>
        <div className="inputs" aria-live="polite">
          <div>
            <div className="label">Name</div>
            <input className="input" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" required />
          </div>
          <div>
            <div className="label">Work email</div>
            <input className="input" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@company.com" required />
          </div>
          <div>
            <div className="label">Company (optional)</div>
            <input className="input" value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="Company name" />
          </div>
          <div>
            <div className="label">Project goal</div>
            <textarea className="textarea" rows={4} value={form.goal} onChange={(e) => update('goal', e.target.value)} placeholder="What are you trying to achieve?" required />
          </div>
          <div className="form-row">
            <div>
              <div className="label">Timeline</div>
              <input className="input" value={form.timeline} onChange={(e) => update('timeline', e.target.value)} placeholder="e.g., 4–6 weeks" required />
            </div>
            <div>
              <div className="label">Budget (optional)</div>
              <input className="input" value={form.budget} onChange={(e) => update('budget', e.target.value)} placeholder="e.g., $10–20k" />
            </div>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" checked={form.consent} onChange={(e) => update('consent', e.target.checked)} />
            <span>I agree to be contacted about this inquiry</span>
          </label>
          <div>
            <Button type="submit" disabled={status.state === 'loading'}>
              {status.state === 'loading' ? 'Submitting…' : 'Request a discovery call'}
            </Button>
          </div>
          {status.state === 'success' && <div className="form-message success">{status.message}</div>}
          {status.state === 'error' && <div className="form-message error">{status.message}</div>}
        </div>
      </form>
    </Section>
  )
}