import React from 'react'
import { CFooter } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cibGithub } from '@coreui/icons'

const Footer = () => {
  return (
    <CFooter className="px-4">
      <div>
        <span className="ms-1">&copy; 2026 Sonhando Alto.</span>
      </div>
      <div className="ms-auto">
        <span className="me-1">Desenvolvido por</span>
        <strong>Eberson dos Santos Cosme </strong>
        <a href="https://github.com/ebersc" target="_blank" rel="noopener noreferrer">
          <CIcon icon={cibGithub} />
        </a>
      </div>
    </CFooter>
  )
}

export default React.memo(Footer)
