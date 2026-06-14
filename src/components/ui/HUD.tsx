import React, { useState, useEffect } from 'react'
import { usePortfolio } from '../../hooks/usePortfolioContext'

export default function HUD() {
  const { muted, toggleMute, modalType } = usePortfolio()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1200)
    return () => clearTimeout(t)
  }, [])

  if (!visible) return null

  return (
    <>
      {/* Top bar */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 10,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 32px',
        background: 'linear-gradient(to bottom, rgba(0,0,15,0.9) 0%, transparent 100%)',
        pointerEvents: 'none',
        animation: 'fadeInUp 0.8s ease forwards',
      }}>
        <div style={{ pointerEvents: 'auto' }}>
          <div style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '13px',
            fontWeight: 700,
            color: '#FDB813',
            letterSpacing: '3px',
            textTransform: 'uppercase',
          }}>
            Abdullah Esmael
          </div>
          <div style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: '10px',
            color: '#4FC3F7',
            letterSpacing: '2px',
            marginTop: '2px',
            opacity: 0.8,
          }}>
            Full Stack & AI Engineer
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', pointerEvents: 'auto', alignItems: 'center' }}>
          <button
            onClick={toggleMute}
            style={{
              background: 'rgba(13,13,40,0.7)',
              border: '1px solid rgba(79,195,247,0.3)',
              borderRadius: '8px',
              color: muted ? '#4FC3F7' : '#FDB813',
              padding: '8px 14px',
              fontFamily: 'Space Mono, monospace',
              fontSize: '11px',
              cursor: 'pointer',
              letterSpacing: '1px',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s ease',
            }}
          >
            {muted ? '🔇 MUTED' : '🔊 SOUND'}
          </button>
        </div>
      </div>

      {/* Bottom hint */}
      {!modalType && (
        <div style={{
          position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          zIndex: 10,
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          color: 'rgba(79,195,247,0.6)',
          letterSpacing: '2px',
          textAlign: 'center',
          pointerEvents: 'none',
          animation: 'fadeInUp 1s ease 2s both',
        }}>
          CLICK SUN OR PLANETS TO EXPLORE · MOVE MOUSE TO NAVIGATE
        </div>
      )}

      {/* Corner decorations */}
      <div style={{
        position: 'fixed', bottom: 20, right: 24, zIndex: 10,
        display: 'flex', flexDirection: 'column', gap: '6px',
        pointerEvents: 'none',
        animation: 'fadeInUp 0.8s ease 0.5s both',
      }}>
        {['AgentX', 'StreamFetch', 'Gift Planner', 'Gym Mgmt'].map((name, i) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: ['#1a9fff','#9b59b6','#e91e8c','#ff5722'][i],
              boxShadow: `0 0 6px ${ ['#1a9fff','#9b59b6','#e91e8c','#ff5722'][i]}`,
            }} />
            <span style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '9px',
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: '1px',
            }}>{name}</span>
          </div>
        ))}
      </div>

      {/* Scanline overlay */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 5, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,20,0.03) 2px, rgba(0,0,20,0.03) 4px)',
      }} />
    </>
  )
}
