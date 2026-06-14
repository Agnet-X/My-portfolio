export type ModalType = 'project' | 'sun' | 'skills' | 'education' | 'certifications' | null

export interface PortfolioState {
  selectedId: string | null
  modalType: ModalType
  hoveredId: string | null
  isTransitioning: boolean
  cameraTarget: [number, number, number] | null
  muted: boolean
}

// Global state using a simple event-based singleton
class PortfolioStore {
  private state: PortfolioState = {
    selectedId: null,
    modalType: null,
    hoveredId: null,
    isTransitioning: false,
    cameraTarget: null,
    muted: true,
  }

  private listeners: Set<() => void> = new Set()

  getState() {
    return { ...this.state }
  }

  setState(partial: Partial<PortfolioState>) {
    this.state = { ...this.state, ...partial }
    this.listeners.forEach(fn => fn())
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }
}

export const portfolioStore = new PortfolioStore()
