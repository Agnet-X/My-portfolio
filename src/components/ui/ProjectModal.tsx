import React from 'react'
import { usePortfolio } from '../../hooks/usePortfolioContext'
import { PROJECTS } from '../../data/portfolioData'
import ModalWrapper from './ModalWrapper'

const planetTypeIcons: Record<string, string> = {
  gas: '🌌', rocky: '🪨', ice: '❄️', lava: '🌋', ocean: '🌊',
}

export default function ProjectModal() {
  const { selectedId } = usePortfolio()
  const project = PROJECTS.find(p => p.id === selectedId)
  if (!project) return null

  return (
    <ModalWrapper accentColor={project.color}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '10px' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '14px',
            background: `radial-gradient(circle at 40% 40%, ${project.color}, ${project.atmosphereColor})`,
            border: `1px solid ${project.color}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px',
            flexShrink: 0,
          }}>
            {planetTypeIcons[project.planetType]}
          </div>
          <div>
            <div style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '22px',
              fontWeight: 700,
              color: project.color,
              letterSpacing: '2px',
            }}>
              {project.name}
            </div>
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '11px',
              color: 'rgba(255,255,255,0.5)',
              letterSpacing: '1.5px',
              marginTop: '3px',
            }}>
              {project.description}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: `linear-gradient(90deg, ${project.color}44, transparent)`,
        }} />
      </div>

      {/* Description */}
      <div style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '14px',
        lineHeight: '1.8',
        color: 'rgba(232,234,246,0.85)',
        marginBottom: '28px',
      }}>
        {project.longDescription}
      </div>

      {/* Technologies */}
      <div style={{ marginBottom: '24px' }}>
        <SectionLabel color={project.color}>Technologies</SectionLabel>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
          {project.technologies.map(tech => (
            <span key={tech} style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '11px',
              padding: '5px 12px',
              borderRadius: '20px',
              background: `${project.color}15`,
              border: `1px solid ${project.color}33`,
              color: project.color,
              letterSpacing: '0.5px',
            }}>
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ marginBottom: '32px' }}>
        <SectionLabel color={project.color}>Features</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '12px' }}>
          {project.features.map(f => (
            <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <div style={{
                width: '5px', height: '5px', borderRadius: '50%', marginTop: '6px',
                background: project.color,
                boxShadow: `0 0 6px ${project.color}`,
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                color: 'rgba(232,234,246,0.75)',
                lineHeight: '1.5',
              }}>
                {f}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <ActionButton
          href={project.github}
          color={project.color}
          icon="⚡"
          label="View on GitHub"
          primary
        />
        {project.demo && (
          <ActionButton
            href={project.demo}
            color={project.color}
            icon="🌐"
            label="Live Demo"
          />
        )}
      </div>
    </ModalWrapper>
  )
}

function SectionLabel({ children, color }: { children: string; color: string }) {
  return (
    <div style={{
      fontFamily: 'Orbitron, sans-serif',
      fontSize: '11px',
      fontWeight: 600,
      color,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    }}>
      <div style={{ width: '16px', height: '1px', background: color }} />
      {children}
    </div>
  )
}

function ActionButton({ href, color, icon, label, primary }: {
  href: string; color: string; icon: string; label: string; primary?: boolean
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '11px 22px',
        borderRadius: '10px',
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '1.5px',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        background: primary ? `linear-gradient(135deg, ${color}cc, ${color}88)` : 'transparent',
        border: `1px solid ${color}${primary ? 'ff' : '44'}`,
        color: primary ? '#fff' : color,
        boxShadow: primary ? `0 4px 20px ${color}44` : 'none',
      }}
      onMouseOver={e => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.transform = 'translateY(-2px)'
        el.style.boxShadow = `0 6px 24px ${color}66`
      }}
      onMouseOut={e => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = primary ? `0 4px 20px ${color}44` : 'none'
      }}
    >
      <span>{icon}</span>
      {label}
    </a>
  )
}
