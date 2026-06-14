import React, { ReactNode, useEffect, useState } from 'react'
import { usePortfolio } from '../../hooks/usePortfolioContext'

interface ModalWrapperProps {
  children: ReactNode
  accentColor?: string
  width?: string
}

export default function ModalWrapper({ children, accentColor = '#4FC3F7', width = '680px' }: ModalWrapperProps) {
  const { closeModal } = usePortfolio()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeModal])

  return (
    <div
      onClick={closeModal}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,10,0.75)',
        backdropFilter: 'blur(6px)',
        padding: '20px',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: width,
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'rgba(5,5,20,0.92)',
          backdropFilter: 'blur(24px)',
          border: `1px solid ${accentColor}33`,
          borderRadius: '20px',
          boxShadow: `0 0 60px ${accentColor}22, 0 0 120px ${accentColor}11, inset 0 0 40px rgba(0,0,0,0.4)`,
          transform: visible ? 'scale(1) translateY(0)' : 'scale(0.96) translateY(20px)',
          transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
          scrollbarWidth: 'thin',
          scrollbarColor: `${accentColor}44 transparent`,
        }}
      >
        {/* Top glow line */}
        <div style={{
          position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px',
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          borderRadius: '1px',
        }} />

        {/* Corner decorations */}
        {['top-left','top-right','bottom-left','bottom-right'].map(pos => (
          <div key={pos} style={{
            position: 'absolute',
            [pos.includes('top') ? 'top' : 'bottom']: '12px',
            [pos.includes('left') ? 'left' : 'right']: '12px',
            width: '16px', height: '16px',
            borderTop: pos.includes('top') ? `1px solid ${accentColor}77` : 'none',
            borderBottom: pos.includes('bottom') ? `1px solid ${accentColor}77` : 'none',
            borderLeft: pos.includes('left') ? `1px solid ${accentColor}77` : 'none',
            borderRight: pos.includes('right') ? `1px solid ${accentColor}77` : 'none',
          }} />
        ))}

        {/* Close button */}
        <button
          onClick={closeModal}
          style={{
            position: 'absolute', top: '16px', right: '16px',
            width: '32px', height: '32px',
            background: 'rgba(255,255,255,0.05)',
            border: `1px solid ${accentColor}44`,
            borderRadius: '8px',
            color: `${accentColor}cc`,
            cursor: 'pointer',
            fontSize: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease',
            zIndex: 10,
          }}
          onMouseOver={e => {
            (e.currentTarget as HTMLButtonElement).style.background = `${accentColor}22`
            ;(e.currentTarget as HTMLButtonElement).style.color = '#fff'
          }}
          onMouseOut={e => {
            (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)'
            ;(e.currentTarget as HTMLButtonElement).style.color = `${accentColor}cc`
          }}
        >
          ✕
        </button>

        <div style={{ padding: '36px' }}>
          {children}
        </div>
      </div>
    </div>
  )
}
