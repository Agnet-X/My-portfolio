import React, { useMemo } from 'react'
import * as THREE from 'three'
import { usePortfolio } from '../../hooks/usePortfolioContext'

interface OrbitRingProps {
  radius: number
  color: string
  id: string
  dashed?: boolean
}

export default function OrbitRing({ radius, color, id, dashed }: OrbitRingProps) {
  const { hoveredId } = usePortfolio()
  const isHovered = hoveredId === id

  const [geometry, material] = useMemo(() => {
    const points: THREE.Vector3[] = []
    const segments = 256
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2
      points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius))
    }
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    const mat = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: isHovered ? 0.7 : dashed ? 0.15 : 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    return [geo, mat]
  }, [radius, color, dashed, isHovered])

  return <primitive object={new THREE.Line(geometry, material)} />
}
