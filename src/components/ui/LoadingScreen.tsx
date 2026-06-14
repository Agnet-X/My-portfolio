import React, { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('Initializing Universe...')

  const phases = [
    'Initializing Universe...',
    'Generating Star Systems...',
    'Aligning Planetary Orbits...',
    'Loading Solar Plasma...',
    'Preparing Warp Drive...',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        const next = Math.min(p + Math.random() * 8 + 2, 100)
        setPhase(phases[Math.floor((next / 100) * phases.length)] || phases[phases.length - 1])
        return next
      })
    }, 120)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: '#00000f',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: '32px',
    }}>
      {/* Animated sun */}
      <div style={{ position: 'relative', width: '80px', height: '80px' }}>
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'radial-gradient(circle, #FDB813, #FF6B00, #FF2200)',
          animation: 'pulse-glow 2s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', inset: '-15px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(253,184,19,0.3), transparent)',
          animation: 'pulse-glow 2s ease-in-out infinite 0.5s',
        }} />
      </div>

      {/* Title */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '22px',
          fontWeight: 700,
          color: '#FDB813',
          letterSpacing: '4px',
          textTransform: 'uppercase',
          marginBottom: '8px',
        }}>
          Abdullah Esmael
        </div>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          color: '#4FC3F7',
          letterSpacing: '3px',
          opacity: 0.8,
        }}>
          SOLAR PORTFOLIO
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width: '280px' }}>
        <div style={{
          width: '100%', height: '2px',
          background: 'rgba(79,195,247,0.15)',
          borderRadius: '1px',
          overflow: 'hidden',
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #4FC3F7, #FDB813)',
            borderRadius: '1px',
            transition: 'width 0.12s ease',
            boxShadow: '0 0 8px #4FC3F7',
          }} />
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          marginTop: '8px',
          fontFamily: 'Space Mono, monospace',
          fontSize: '9px',
          color: 'rgba(79,195,247,0.6)',
          letterSpacing: '1px',
        }}>
          <span>{phase}</span>
          <span>{Math.floor(progress)}%</span>
        </div>
      </div>
    </div>
  )
}
