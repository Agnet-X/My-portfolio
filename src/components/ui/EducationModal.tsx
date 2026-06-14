import React from 'react'
import { EDUCATION } from '../../data/portfolioData'
import ModalWrapper from './ModalWrapper'

export default function EducationModal() {
  const color = '#69f0ae'

  return (
    <ModalWrapper accentColor={color} width="540px">
      <div style={{ marginBottom: '28px' }}>
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '20px',
          fontWeight: 700,
          color,
          letterSpacing: '3px',
          marginBottom: '6px',
        }}>
          🎓 EDUCATION STATION
        </div>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          color: 'rgba(255,255,255,0.4)',
          letterSpacing: '1.5px',
        }}>
          Academic background & knowledge base
        </div>
      </div>

      <div style={{ height: '1px', background: `linear-gradient(90deg, ${color}44, transparent)`, marginBottom: '28px' }} />

      {/* Degree card */}
      <div style={{
        padding: '24px',
        background: `${color}0a`,
        border: `1px solid ${color}33`,
        borderRadius: '14px',
        marginBottom: '20px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative orb */}
        <div style={{
          position: 'absolute', top: '-20px', right: '-20px',
          width: '100px', height: '100px', borderRadius: '50%',
          background: `radial-gradient(circle, ${color}22, transparent)`,
          pointerEvents: 'none',
        }} />

        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '15px',
          fontWeight: 700,
          color: '#fff',
          marginBottom: '8px',
          lineHeight: '1.4',
        }}>
          {EDUCATION.degree}
        </div>

        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          color,
          marginBottom: '4px',
          fontWeight: 600,
        }}>
          {EDUCATION.university}
        </div>

        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          color: 'rgba(255,255,255,0.5)',
          letterSpacing: '1px',
          marginBottom: '16px',
        }}>
          📍 {EDUCATION.location}
        </div>

        {/* Timeline */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <InfoChip color={color} label="STATUS" value={EDUCATION.level} />
          <InfoChip color={color} label="GRADUATION" value={EDUCATION.graduation} />
        </div>
      </div>

      {/* Courses */}
      <div>
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '10px',
          fontWeight: 600,
          color,
          letterSpacing: '2.5px',
          marginBottom: '14px',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          <div style={{ width: '14px', height: '1px', background: color }} />
          RELEVANT COURSEWORK
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {EDUCATION.courses.map((course, i) => (
            <div key={course} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                background: `${color}22`,
                border: `1px solid ${color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Space Mono, monospace',
                fontSize: '9px',
                color,
              }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                color: 'rgba(232,234,246,0.85)',
              }}>
                {course}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ModalWrapper>
  )
}

function InfoChip({ color, label, value }: { color: string; label: string; value: string }) {
  return (
    <div style={{
      padding: '8px 14px',
      background: `${color}12`,
      border: `1px solid ${color}33`,
      borderRadius: '8px',
    }}>
      <div style={{
        fontFamily: 'Space Mono, monospace',
        fontSize: '8px',
        color: color,
        letterSpacing: '2px',
        marginBottom: '2px',
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '12px',
        fontWeight: 600,
        color: '#fff',
        letterSpacing: '0.5px',
      }}>
        {value}
      </div>
    </div>
  )
}
