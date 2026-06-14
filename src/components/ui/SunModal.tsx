import React from 'react'
import { CONTACT } from '../../data/portfolioData'
import ModalWrapper from './ModalWrapper'

export default function SunModal() {
  return (
    <ModalWrapper accentColor="#FDB813" width="520px">
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        {/* Sun animation */}
        <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 20px' }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: 'radial-gradient(circle at 40% 35%, #fff7aa, #FDB813 40%, #FF6B00 75%, #FF2200)',
            animation: 'pulse-glow 3s ease-in-out infinite',
            boxShadow: '0 0 30px #FDB81366, 0 0 60px #FF6B0033',
          }} />
          <div style={{
            position: 'absolute', inset: '-12px', borderRadius: '50%',
            border: '1px solid #FDB81333',
            animation: 'spin-slow 8s linear infinite',
          }} />
          <div style={{
            position: 'absolute', inset: '-22px', borderRadius: '50%',
            border: '1px dashed #FF6B0022',
            animation: 'spin-slow 14s linear infinite reverse',
          }} />
        </div>

        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '24px',
          fontWeight: 700,
          color: '#FDB813',
          letterSpacing: '3px',
          marginBottom: '6px',
        }}>
          {CONTACT.name}
        </div>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '11px',
          color: '#FF6B00',
          letterSpacing: '2px',
          opacity: 0.9,
          marginBottom: '4px',
        }}>
          {CONTACT.title}
        </div>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '10px',
          color: 'rgba(255,255,255,0.4)',
          letterSpacing: '1px',
        }}>
          📍 {CONTACT.location}
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #FDB813, transparent)', marginBottom: '28px' }} />

      {/* Contact info grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
        <ContactRow icon="📧" label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} color="#FDB813" />
        <ContactRow icon="📞" label="Phone" value={CONTACT.phone} href={`tel:${CONTACT.phone}`} color="#FDB813" />
      </div>

      {/* Action buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
        <SunButton href={`tel:${CONTACT.phone}`} icon="📞" label="Call Now" color="#FDB813" />
        <SunButton href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g,'')}`} icon="💬" label="WhatsApp" color="#25D366" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <SunButton href={CONTACT.github} icon="⚡" label="GitHub" color="#4FC3F7" />
        <SunButton
          href="#"
          icon="📄"
          label="Download CV"
          color="#FF6B00"
          onClick={() => alert('CV download would be configured with your actual file URL.')}
        />
      </div>

      {/* Footer note */}
      <div style={{
        marginTop: '24px',
        textAlign: 'center',
        fontFamily: 'Space Mono, monospace',
        fontSize: '10px',
        color: 'rgba(255,255,255,0.3)',
        letterSpacing: '1px',
      }}>
        Open to internships & collaborations
      </div>
    </ModalWrapper>
  )
}

function ContactRow({ icon, label, value, href, color }: {
  icon: string; label: string; value: string; href: string; color: string
}) {
  return (
    <a
      href={href}
      style={{
        display: 'flex', alignItems: 'center', gap: '14px',
        padding: '12px 16px', borderRadius: '10px',
        background: `${color}0a`,
        border: `1px solid ${color}22`,
        textDecoration: 'none',
        transition: 'all 0.2s ease',
      }}
      onMouseOver={e => {
        (e.currentTarget as HTMLAnchorElement).style.background = `${color}18`
        ;(e.currentTarget as HTMLAnchorElement).style.borderColor = `${color}55`
      }}
      onMouseOut={e => {
        (e.currentTarget as HTMLAnchorElement).style.background = `${color}0a`
        ;(e.currentTarget as HTMLAnchorElement).style.borderColor = `${color}22`
      }}
    >
      <span style={{ fontSize: '16px' }}>{icon}</span>
      <div>
        <div style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '9px',
          color: color,
          letterSpacing: '2px',
          marginBottom: '2px',
        }}>
          {label.toUpperCase()}
        </div>
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '13px',
          color: 'rgba(232,234,246,0.9)',
        }}>
          {value}
        </div>
      </div>
    </a>
  )
}

function SunButton({ href, icon, label, color, onClick }: {
  href: string; icon: string; label: string; color: string; onClick?: () => void
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        padding: '12px 16px', borderRadius: '10px',
        background: `${color}18`,
        border: `1px solid ${color}44`,
        color,
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '1.5px',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
      }}
      onMouseOver={e => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.background = `${color}30`
        el.style.transform = 'translateY(-2px)'
        el.style.boxShadow = `0 6px 20px ${color}33`
      }}
      onMouseOut={e => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.background = `${color}18`
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'none'
      }}
    >
      <span style={{ fontSize: '14px' }}>{icon}</span>
      {label}
    </a>
  )
}
