import React from 'react'
import { SKILLS } from '../../data/portfolioData'
import ModalWrapper from './ModalWrapper'

const categoryColors: Record<string, string> = {
  'Programming Languages': '#4FC3F7',
  'Web Development': '#69f0ae',
  'Mobile Development': '#FFB74D',
  'Artificial Intelligence': '#CE93D8',
  'Databases': '#F48FB1',
  'CS Fundamentals': '#80CBC4',
  'Tools & Platforms': '#A5D6A7',
}

export default function SkillsModal() {
  return (
    <ModalWrapper accentColor="#00e5ff" width="720px">
      <div style={{ marginBottom: '28px' }}>
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '20px',
          fontWeight: 700,
          color: '#00e5ff',
          letterSpacing: '3px',
          marginBottom: '6px',
        }}>
          ⚡ SKILLS STATION
        </div>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          color: 'rgba(255,255,255,0.4)',
          letterSpacing: '1.5px',
        }}>
          Technical expertise across multiple disciplines
        </div>
      </div>

      <div style={{ height: '1px', background: 'linear-gradient(90deg, #00e5ff44, transparent)', marginBottom: '28px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {Object.entries(SKILLS).map(([category, skills]) => {
          const color = categoryColors[category] || '#4FC3F7'
          return (
            <div key={category} style={{
              padding: '18px',
              background: `${color}08`,
              border: `1px solid ${color}22`,
              borderRadius: '12px',
              transition: 'all 0.2s ease',
            }}
              onMouseOver={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${color}44`
                ;(e.currentTarget as HTMLDivElement).style.background = `${color}12`
              }}
              onMouseOut={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${color}22`
                ;(e.currentTarget as HTMLDivElement).style.background = `${color}08`
              }}
            >
              <div style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '9px',
                fontWeight: 600,
                color,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '12px',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <div style={{ width: '12px', height: '1px', background: color }} />
                {category}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {skills.map(skill => (
                  <span key={skill} style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px',
                    padding: '3px 10px',
                    borderRadius: '20px',
                    background: `${color}15`,
                    color: 'rgba(232,234,246,0.8)',
                    border: `1px solid ${color}22`,
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </ModalWrapper>
  )
}
