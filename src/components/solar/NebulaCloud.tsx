import React, { useMemo } from 'react'
import * as THREE from 'three'

export default function NebulaCloud() {
  const clouds = useMemo(() => {
    const result = []
    const configs = [
      { pos: [80, 30, -100] as [number,number,number], color: '#1a0a3a', count: 400, spread: 40 },
      { pos: [-120, -20, -80] as [number,number,number], color: '#0a1a3a', count: 350, spread: 35 },
      { pos: [60, -40, 120] as [number,number,number], color: '#1a0a2a', count: 300, spread: 30 },
      { pos: [-60, 50, 80] as [number,number,number], color: '#0a2a1a', count: 250, spread: 25 },
    ]

    for (const cfg of configs) {
      const positions = new Float32Array(cfg.count * 3)
      const colors = new Float32Array(cfg.count * 3)
      const col = new THREE.Color(cfg.color)

      for (let i = 0; i < cfg.count; i++) {
        positions[i*3] = cfg.pos[0] + (Math.random()-0.5)*cfg.spread*2
        positions[i*3+1] = cfg.pos[1] + (Math.random()-0.5)*cfg.spread
        positions[i*3+2] = cfg.pos[2] + (Math.random()-0.5)*cfg.spread*2

        const brightness = 0.3 + Math.random() * 0.7
        colors[i*3] = col.r * brightness
        colors[i*3+1] = col.g * brightness
        colors[i*3+2] = col.b * brightness
      }

      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      result.push(geo)
    }
    return result
  }, [])

  return (
    <>
      {clouds.map((geo, i) => (
        <points key={i} geometry={geo}>
          <pointsMaterial
            size={2.5}
            sizeAttenuation
            vertexColors
            transparent
            opacity={0.4}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      ))}
    </>
  )
}
