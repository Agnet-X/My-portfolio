import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface AsteroidBeltProps {
  radius: number
  count: number
}

export default function AsteroidBelt({ radius, count }: AsteroidBeltProps) {
  const groupRef = useRef<THREE.Group>(null!)

  const asteroids = useMemo(() => {
    const data = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3
      const r = radius + (Math.random() - 0.5) * 2.5
      const y = (Math.random() - 0.5) * 0.5
      const size = Math.random() * 0.06 + 0.02
      data.push({ angle, r, y, size, speed: 0.003 + Math.random() * 0.002 })
    }
    return data
  }, [radius, count])

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    asteroids.forEach((a, i) => {
      pos[i * 3] = Math.cos(a.angle) * a.r
      pos[i * 3 + 1] = a.y
      pos[i * 3 + 2] = Math.sin(a.angle) * a.r
    })
    return pos
  }, [asteroids, count])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [positions])

  const mat = useMemo(() => new THREE.PointsMaterial({
    color: '#888899',
    size: 0.12,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
  }), [])

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0004
    }
  })

  return (
    <group ref={groupRef}>
      <points geometry={geo} material={mat} />
    </group>
  )
}
