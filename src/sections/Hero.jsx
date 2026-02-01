import React from 'react'
import Section from '../components/Section.jsx'
import Button from '../components/Button.jsx'

export default function Hero() {
  return (
    <Section className="hero">
      <div className="container">
        <h1>Pragmatic AI Consulting for Teams That Ship</h1>
        <p>
          We help startups and growing businesses automate workflows, instrument analytics, and integrate
          practical AI—aligned with your goals, timelines, and constraints.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a className="btn" href="#contact">Request a discovery call</a>
          <a className="btn secondary" href="#services">See typical engagements</a>
        </div>
      </div>
    </Section>
  )
}