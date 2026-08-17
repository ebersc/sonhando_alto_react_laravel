import React from 'react';
import {
  CHeader,
  CHeaderToggler,
  CHeaderNav,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CForm,
  CInputGroup,
  CFormInput,
  CButton
} from '@coreui/react';

export default function Topbar({ onToggleSidebar }) {
  return (
    <CHeader className="mb-4 border-bottom-0 shadow-sm bg-white py-2">
      {/* Botão de Hambúrguer (Mobile) */}
      <CHeaderToggler 
        className="d-md-none border-0 ms-2" 
        onClick={onToggleSidebar}
      >
        <i className="fa fa-bars text-primary"></i>
      </CHeaderToggler>

      {/* Menu do Lado Direito */}
      <CHeaderNav className="ms-auto pe-3 align-items-center">
        
        {/* Dropdown de Busca (Visível apenas em telas bem pequenas) */}
        <CDropdown variant="nav-item" className="d-sm-none">
          <CDropdownToggle 
            caret={false} 
            className="nav-link py-2"
          >
            <i className="fas fa-search fa-fw text-secondary"></i>
          </CDropdownToggle>
          
          <CDropdownMenu className="p-3 shadow border-0" alignment="end">
            <CForm className="w-100">
              <CInputGroup>
                <CFormInput 
                  type="text" 
                  placeholder="Pesquisar..." 
                  className="bg-light border-0"
                />
                <CButton color="primary" type="button">
                  <i className="fas fa-search fa-sm"></i>
                </CButton>
              </CInputGroup>
            </CForm>
          </CDropdownMenu>
        </CDropdown>

        {/* Divisor Visual */}
        <div className="vr d-none d-sm-block mx-3 text-secondary" style={{ height: '1.5em' }}></div>

        {/* Espaço para o menu de Usuário / Dropdown de Perfil */}
        <CHeaderNav className="align-items-center">
          {/* Você pode colocar seu avatar e nome de usuário aqui no futuro */}
        </CHeaderNav>

      </CHeaderNav>
    </CHeader>
  );
}