import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Starfield() {
  const pointsRef = useRef<THREE.Points>(null!)
  const shootingRef = useRef<THREE.Mesh>(null!)
  const shootingTimer = useRef(0)
  const shootingPos = useRef(new THREE.Vector3())
  const shootingDir = useRef(new THREE.Vector3())
  const shootingActive = useRef(false)
  const shootingProgress = useRef(0)

  const { positions, sizes, colors } = useMemo(() => {
    const count = 3000
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const r = THREE.MathUtils.randFloat(80, 400)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      sizes[i] = Math.random() * 2 + 0.5

      // Color variation: white, blue-white, yellow-white
      const type = Math.random()
      if (type < 0.7) { colors[i*3]=1; colors[i*3+1]=1; colors[i*3+2]=1 }
      else if (type < 0.85) { colors[i*3]=0.7; colors[i*3+1]=0.8; colors[i*3+2]=1 }
      else { colors[i*3]=1; colors[i*3+1]=0.95; colors[i*3+2]=0.7 }
    }

    return { positions, sizes, colors }
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [positions, sizes, colors])

  const material = useMemo(() => new THREE.PointsMaterial({
    size: 0.6,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    shootingTimer.current += 0.016

    if (shootingTimer.current > 4 && !shootingActive.current) {
      shootingTimer.current = 0
      shootingActive.current = true
      shootingProgress.current = 0
      shootingPos.current.set(
        THREE.MathUtils.randFloatSpread(100),
        THREE.MathUtils.randFloat(20, 60),
        THREE.MathUtils.randFloatSpread(100)
      )
      shootingDir.current.set(
        THREE.MathUtils.randFloat(-1, 1),
        -1,
        THREE.MathUtils.randFloat(-0.5, 0.5)
      ).normalize()
    }

    if (shootingActive.current && shootingRef.current) {
      shootingProgress.current += 0.04
      const p = shootingProgress.current
      shootingRef.current.position.copy(shootingPos.current).addScaledVector(shootingDir.current, p * 20)
      shootingRef.current.visible = p < 1
      if (p >= 1) shootingActive.current = false
    }
  })

  return (
    <>
      <points ref={pointsRef} geometry={geometry} material={material} />
      {/* Shooting star */}
      <mesh ref={shootingRef} visible={false}>
        <sphereGeometry args={[0.1, 4, 4]} />
        <meshBasicMaterial color="#ffffff" blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </>
  )
}
