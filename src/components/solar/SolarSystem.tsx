import React, { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Stars, Environment } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { usePortfolio } from '../../hooks/usePortfolioContext'
import Sun from './Sun'
import Planet from './Planet'
import Station from './Station'
import OrbitRing from './OrbitRing'
import Starfield from './Starfield'
import AsteroidBelt from './AsteroidBelt'
import NebulaCloud from './NebulaCloud'
import { PROJECTS, STATIONS } from '../../data/portfolioData'

export default function SolarSystem() {
  const { camera, gl } = useThree()
  const { modalType, isTransitioning } = usePortfolio()
  const groupRef = useRef<THREE.Group>(null!)
  const mouseRef = useRef({ x: 0, y: 0 })
  const targetRotRef = useRef({ x: 0, y: 0 })

  // Drag state
  const isDragging = useRef(false)
  const lastMouse = useRef({ x: 0, y: 0 })
  const dragRot = useRef({ x: 0, y: 0 })
  const velocity = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = gl.domElement

    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true
      lastMouse.current = { x: e.clientX, y: e.clientY }
      velocity.current = { x: 0, y: 0 }
      canvas.style.cursor = 'grabbing'
    }

    const onMouseMove = (e: MouseEvent) => {
      // Parallax when not dragging
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2

      if (!isDragging.current) return
      const dx = e.clientX - lastMouse.current.x
      const dy = e.clientY - lastMouse.current.y
      velocity.current = { x: dy * 0.005, y: dx * 0.005 }
      dragRot.current.x += dy * 0.005
      dragRot.current.y += dx * 0.005
      lastMouse.current = { x: e.clientX, y: e.clientY }
    }

    const onMouseUp = () => {
      isDragging.current = false
      canvas.style.cursor = 'grab'
    }

    canvas.style.cursor = 'grab'
    canvas.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)

    return () => {
      canvas.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [gl])

  // Zoom toward mouse position
  useEffect(() => {
    const canvas = gl.domElement
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()

      // Get mouse position in NDC (-1 to 1)
      const rect = canvas.getBoundingClientRect()
      const mx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const my = -((e.clientY - rect.top) / rect.height) * 2 + 1

      // Ray from camera through mouse
      const ray = new THREE.Vector3(mx, my, 0.5)
      ray.unproject(camera)
      ray.sub(camera.position).normalize()

      const zoomSpeed = 0.08
      const distance = e.deltaY > 0 ? 1 : -1
      const currentDist = camera.position.length()
      const minDist = 8
      const maxDist = 60

      if ((distance < 0 && currentDist > minDist) || (distance > 0 && currentDist < maxDist)) {
        camera.position.addScaledVector(ray, -distance * zoomSpeed * currentDist * 0.5)
        // Clamp distance
        const newDist = camera.position.length()
        if (newDist < minDist) camera.position.setLength(minDist)
        if (newDist > maxDist) camera.position.setLength(maxDist)
      }
    }
    canvas.addEventListener('wheel', onWheel, { passive: false })
    return () => canvas.removeEventListener('wheel', onWheel)
  }, [gl, camera])

  // Initial camera animation
  useEffect(() => {
    camera.position.set(0, 30, 60)
    gsap.to(camera.position, {
      x: 0, y: 8, z: 28,
      duration: 3,
      ease: 'power3.out',
    })
  }, [camera])

  useFrame(() => {
    if (!groupRef.current) return
    if (isTransitioning || modalType) return

    if (isDragging.current) {
      // Direct drag rotation
      groupRef.current.rotation.x = dragRot.current.x
      groupRef.current.rotation.y = dragRot.current.y
    } else {
      // Inertia after release
      velocity.current.x *= 0.95
      velocity.current.y *= 0.95
      dragRot.current.x += velocity.current.x
      dragRot.current.y += velocity.current.y

      // Gentle parallax drift on top
      const parallaxX = mouseRef.current.y * 0.03
      const parallaxY = mouseRef.current.x * 0.03
      groupRef.current.rotation.x += (dragRot.current.x + parallaxX - groupRef.current.rotation.x) * 0.05
      groupRef.current.rotation.y += (dragRot.current.y + parallaxY - groupRef.current.rotation.y) * 0.05
    }
  })

  return (
    <>
      {/* Ambient space lighting */}
      <ambientLight intensity={0.08} color="#1a237e" />
      <pointLight position={[0, 0, 0]} intensity={4} color="#FDB813" distance={80} decay={2} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#FF6B00" distance={120} decay={1.5} />

      {/* Deep space background */}
      <Stars radius={300} depth={100} count={8000} factor={4} saturation={0.5} fade speed={0.3} />
      <Starfield />
      <NebulaCloud />

      <group ref={groupRef}>
        {/* Sun */}
        <Sun />

        {/* Orbit rings */}
        {PROJECTS.map(p => (
          <OrbitRing key={`orbit-${p.id}`} radius={p.orbitRadius} color={p.color} id={p.id} />
        ))}
        {STATIONS.map(s => (
          <OrbitRing key={`orbit-${s.id}`} radius={s.orbitRadius} color={s.color} id={s.id} dashed />
        ))}

        {/* Asteroid belt between inner and outer planets */}
        <AsteroidBelt radius={17} count={200} />

        {/* Project planets */}
        {PROJECTS.map(project => (
          <Planet key={project.id} project={project} />
        ))}

        {/* Station objects */}
        {STATIONS.map(station => (
          <Station key={station.id} station={station} />
        ))}
      </group>
    </>
  )
}
