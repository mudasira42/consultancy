import React from 'react'
import Section from '../components/Section.jsx'

const services = [
  {
    title: 'Workflow Automation',
    description:
      'Map key processes, choose fit-for-purpose tools, implement automations, and track measurable savings.',
  },
  {
    title: 'Analytics & Decision Support',
    description:
      'Set up trustworthy data pipelines and dashboards, then build lightweight models to inform decisions.',
  },
  {
    title: 'Product AI Integration',
    description:
      'Identify valuable AI features, prototype quickly, and harden for production with guardrails.',
  },
]

export default function Services() {
  return (
    <Section id="services" title="Services">
      <div className="grid services">
        {services.map((s) => (
          <div key={s.title} className="card">
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}