import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'

export type ModalType = 'project' | 'sun' | 'skills' | 'education' | 'certifications' | null

interface PortfolioContextType {
  selectedId: string | null
  modalType: ModalType
  hoveredId: string | null
  isTransitioning: boolean
  muted: boolean
  openProject: (id: string) => void
  openSun: () => void
  openStation: (type: 'skills' | 'education' | 'certifications') => void
  closeModal: () => void
  setHovered: (id: string | null) => void
  setTransitioning: (v: boolean) => void
  toggleMute: () => void
}

const PortfolioContext = createContext<PortfolioContextType | null>(null)

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [modalType, setModalType] = useState<ModalType>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [muted, setMuted] = useState(true)

  const openProject = useCallback((id: string) => {
    setSelectedId(id)
    setModalType('project')
  }, [])

  const openSun = useCallback(() => {
    setSelectedId('sun')
    setModalType('sun')
  }, [])

  const openStation = useCallback((type: 'skills' | 'education' | 'certifications') => {
    setSelectedId(type)
    setModalType(type)
  }, [])

  const closeModal = useCallback(() => {
    setSelectedId(null)
    setModalType(null)
  }, [])

  const setHovered = useCallback((id: string | null) => {
    setHoveredId(id)
  }, [])

  const setTransitioning = useCallback((v: boolean) => {
    setIsTransitioning(v)
  }, [])

  const toggleMute = useCallback(() => setMuted(m => !m), [])

  return (
    <PortfolioContext.Provider value={{
      selectedId, modalType, hoveredId, isTransitioning, muted,
      openProject, openSun, openStation, closeModal,
      setHovered, setTransitioning, toggleMute,
    }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider')
  return ctx
}
