import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBell,
  cilCalculator,
  cilCalendar,
  cilChartPie,
  cilColorPalette,
  cilCursor,
  cilDescription,
  cilDrop,
  cilExternalLink,
  cilHome,
  cilListRich,
  cilPlus,
  cilUser,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Início',
    to: '/dashboard',
    icon: <CIcon icon={cilHome} customClassName="nav-icon" />
  },
//   {
//     component: CNavTitle,
//     name: 'Listagens',
//   },
  {
    component: CNavGroup,
    name: 'Eventos',
    to: '/eventos',
    icon: <CIcon icon={cilCalendar} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Todos os Eventos',
        to: '/eventos',
      },
      {
        component: CNavItem,
        name: 'Novo evento',
        to: '/evento/cadastro',
      },
    ]
  },
  {
    component: CNavGroup,
    name: 'Clientes',
    to: '/clientes',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Todos os Clientes',
        to: '/clientes',
      },
      {
        component: CNavItem,
        name: 'Novo cliente',
        to: '/clientes/cadastro',
      },
    ]
  },
  {
    component: CNavGroup,
    name: 'Itens',
    to: '/clientes',
    icon: <CIcon icon={cilListRich} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Todos os Itens',
        to: '/itens',
      },
      {
        component: CNavItem,
        name: 'Novo item',
        to: '/itens/cadastro',
      },
    ]
  },
  {
    component: CNavGroup,
    name: 'Temas',
    to: '/clientes',
    icon: <CIcon icon={cilColorPalette} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Todos os temas',
        to: '/temas',
      },
      {
        component: CNavItem,
        name: 'Novo tema',
        to: '/tema/cadastro',
      },
    ]
  }
]

export default _nav