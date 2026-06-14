import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Octahedron, Html } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolio } from '../../hooks/usePortfolioContext'

interface StationData {
  id: string
  name: string
  orbitRadius: number
  orbitSpeed: number
  size: number
  color: string
  glowColor: string
  icon: string
}

export default function Station({ station }: { station: StationData }) {
  const { hoveredId, setHovered, openStation } = usePortfolio()
  const isHovered = hoveredId === station.id
  const orbitRef = useRef<THREE.Group>(null!)
  const meshRef = useRef<THREE.Mesh>(null!)
  const angleRef = useRef(Math.random() * Math.PI * 2)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    angleRef.current += station.orbitSpeed * 0.004

    if (orbitRef.current) {
      orbitRef.current.position.x = Math.cos(angleRef.current) * station.orbitRadius
      orbitRef.current.position.z = Math.sin(angleRef.current) * station.orbitRadius
    }

    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.4
      meshRef.current.rotation.y = t * 0.6
    }
  })

  const handleClick = () => {
    openStation(station.id as 'skills' | 'education' | 'certifications')
  }

  return (
    <group ref={orbitRef}>
      <group
        onPointerOver={() => setHovered(station.id)}
        onPointerOut={() => setHovered(null)}
        onClick={handleClick}
      >
        <Octahedron ref={meshRef} args={[station.size, 0]}>
          <meshStandardMaterial
            color={station.color}
            emissive={station.color}
            emissiveIntensity={isHovered ? 2 : 0.8}
            metalness={0.8}
            roughness={0.2}
            wireframe={false}
          />
        </Octahedron>

        {/* Glow */}
        <Sphere args={[station.size * 2, 16, 16]}>
          <meshBasicMaterial
            color={station.glowColor}
            transparent
            opacity={isHovered ? 0.2 : 0.06}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </Sphere>

        <pointLight
          color={station.glowColor}
          intensity={isHovered ? 0.8 : 0.3}
          distance={4}
          decay={2}
        />

        <Html
          position={[0, station.size * 2.5 + 0.3, 0]}
          center
          distanceFactor={12}
          zIndexRange={[0, 10]}
        >
          <div style={{
            color: isHovered ? '#ffffff' : station.color,
            fontFamily: 'Orbitron, Courier New, monospace',
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            textShadow: `0 0 8px ${station.glowColor}, 0 0 2px #000`,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            opacity: isHovered ? 1 : 0.85,
            transition: 'color 0.2s, opacity 0.2s',
          }}>
            {station.name}
          </div>
        </Html>
      </group>
    </group>
  )
}
