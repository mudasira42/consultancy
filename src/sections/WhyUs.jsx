import React from 'react'
import Section from '../components/Section.jsx'

const points = [
  {
    title: 'Outcome-first delivery',
    body: 'Clear scope, short iterations, and measurable impact—not experiments for their own sake.',
  },
  {
    title: 'Lean and transparent',
    body: 'Straightforward proposals, predictable timelines, and no hidden dependencies.',
  },
  {
    title: 'Vendor-neutral approach',
    body: 'We select tools that fit your stack, budget, and team skills.',
  },
  {
    title: 'Security-minded',
    body: 'Privacy-respecting designs with data boundaries and practical controls.',
  },
]

export default function WhyUs() {
  return (
    <Section id="why-us" title="Why Choose Us">
      <div className="grid" style={{ gridTemplateColumns: '1fr', gap: 16 }}>
        {points.map((p) => (
          <div key={p.title} className="card">
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}