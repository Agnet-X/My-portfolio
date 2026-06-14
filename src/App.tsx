import React, { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { PortfolioProvider } from './hooks/usePortfolioContext'
import SolarSystem from './components/solar/SolarSystem'
import UIOverlay from './components/ui/UIOverlay'
import LoadingScreen from './components/ui/LoadingScreen'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Give the Canvas ~2.5s to initialize before showing content
    const timer = setTimeout(() => setReady(true), 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <PortfolioProvider>
      <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#00000f' }}>
        <Canvas
          camera={{ position: [0, 8, 28], fov: 60, near: 0.1, far: 2000 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
          }}
          shadows
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <SolarSystem />
          </Suspense>
        </Canvas>
        {!ready && <LoadingScreen />}
        <UIOverlay />
      </div>
    </PortfolioProvider>
  )
}
