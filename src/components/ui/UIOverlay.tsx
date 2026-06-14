import React from 'react'
import { usePortfolio } from '../../hooks/usePortfolioContext'
import HUD from './HUD'
import ProjectModal from './ProjectModal'
import SunModal from './SunModal'
import SkillsModal from './SkillsModal'
import EducationModal from './EducationModal'
import CertificationsModal from './CertificationsModal'

export default function UIOverlay() {
  const { modalType } = usePortfolio()

  return (
    <>
      <HUD />
      {modalType === 'project' && <ProjectModal />}
      {modalType === 'sun' && <SunModal />}
      {modalType === 'skills' && <SkillsModal />}
      {modalType === 'education' && <EducationModal />}
      {modalType === 'certifications' && <CertificationsModal />}
    </>
  )
}
