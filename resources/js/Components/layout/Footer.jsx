import React from 'react'
import { CFooter } from '@coreui/react'

const Footer = () => {
  return (
    <CFooter className="px-4">
      <div>
        <span className="ms-1">&copy; 2026 Sonhando Alto.</span>
      </div>
      <div className="ms-auto">
        <span className="me-1">Desenvolvido por</span>
        <strong>Eber</strong>
      </div>
    </CFooter>
  )
}

export default React.memo(Footer)
