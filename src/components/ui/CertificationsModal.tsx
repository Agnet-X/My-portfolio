import React from 'react'
import { CERTIFICATIONS } from '../../data/portfolioData'
import ModalWrapper from './ModalWrapper'

export default function CertificationsModal() {
  const color = '#ffd740'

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
          🏆 CERTIFICATIONS
        </div>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          color: 'rgba(255,255,255,0.4)',
          letterSpacing: '1.5px',
        }}>
          Verified achievements & credentials
        </div>
      </div>

      <div style={{ height: '1px', background: `linear-gradient(90deg, ${color}44, transparent)`, marginBottom: '28px' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {CERTIFICATIONS.map((cert, i) => (
          <div key={i} style={{
            padding: '24px',
            background: `${color}08`,
            border: `1px solid ${color}33`,
            borderRadius: '14px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Gold badge */}
            <div style={{
              position: 'absolute', top: '16px', right: '16px',
              width: '36px', height: '36px', borderRadius: '50%',
              background: `radial-gradient(circle at 40% 35%, #fff7aa, ${color}, #b8860b)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '16px',
              boxShadow: `0 0 12px ${color}44`,
            }}>
              🏆
            </div>

            <div style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '14px',
              fontWeight: 700,
              color: '#fff',
              marginBottom: '4px',
              paddingRight: '48px',
              lineHeight: '1.4',
            }}>
              {cert.name}
            </div>

            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px',
              color,
              marginBottom: '18px',
              fontWeight: 600,
            }}>
              {cert.issuer}
            </div>

            <div style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '9px',
              color,
              letterSpacing: '2px',
              marginBottom: '10px',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <div style={{ width: '12px', height: '1px', background: color }} />
              TOPICS COVERED
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {cert.topics.map(topic => (
                <span key={topic} style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  background: `${color}12`,
                  border: `1px solid ${color}33`,
                  color: 'rgba(232,234,246,0.8)',
                }}>
                  {topic}
                </span>
              ))}
            </div>

            {/* Shimmer effect at bottom */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px',
              background: `linear-gradient(90deg, transparent, ${color}66, transparent)`,
            }} />
          </div>
        ))}
      </div>

      {/* CS50 Harvard badge */}
      <div style={{
        marginTop: '20px',
        padding: '16px',
        background: 'rgba(165,132,0,0.08)',
        border: '1px solid rgba(165,132,0,0.25)',
        borderRadius: '10px',
        textAlign: 'center',
      }}>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          color: 'rgba(255,215,64,0.7)',
          letterSpacing: '1.5px',
        }}>
          🎓 Completed Harvard University's CS50 — one of the world's most prestigious programming courses
        </div>
      </div>
    </ModalWrapper>
  )
}
