import React, { useState } from 'react'
import { router } from '@inertiajs/react'
import { CBadge, CButton, CCard, CCardBody, CCardHeader } from '@coreui/react'
import UniversalTable from '../../Components/UniversalTable'
import CIcon from '@coreui/icons-react'
import { cilCalendar, cilPlus } from '@coreui/icons'
import DefaultLayout from '../../Components/layout/DefaultLayout'

const Eventos = ({ eventos }) => {
  const [propostas, setPropostas] = useState(eventos || [
    { id: 1, cliente: { nome: 'João Silva' }, status: 'aprovado', valor: 15000 },
    { id: 2, cliente: { nome: 'Maria Souza' }, status: 'pendente', valor: 8500 },
    { id: 3, cliente: { nome: 'Carlos Lima' }, status: 'reprovado', valor: 22000 },
    { id: 4, cliente: { nome: 'Ana Paula' }, status: 'pendente', valor: 5400 },
  ])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  
  const handleDelete = (id) => {
    if (!window.confirm('Deseja realmente excluir este registro?')) return
    setPropostas((prev) => prev.filter((item) => item.id !== id))
  }

  const columns = [
    { key: 'id', label: '#' },
    { key: 'cliente.nome', label: 'Cliente' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <CBadge color={value === 'aprovado' ? 'success' : value === 'pendente' ? 'warning' : 'danger'}>
          {value}
        </CBadge>
      ),
    },
    {
      key: 'valor',
      label: 'Valor',
      render: (value) =>
        Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
    },
  ]

  return (
    <DefaultLayout>
      <CCard className='mb-4'>
        <CCardHeader className='bg-primary text-white d-flex justify-content-between align-items-center'>
          <div>
            <CIcon icon={cilCalendar} className="me-2" />
            <strong>Eventos</strong>
          </div>
          <CButton
            color="dark"
            onClick={() => router.visit('/evento/cadastro')}
          >
            <CIcon icon={cilPlus} className="me-2" />
            Novo Evento
          </CButton>
        </CCardHeader>
        <CCardBody>
          <UniversalTable
            columns={columns}
            data={propostas}
            loading={loading}
            emptyMessage="Nenhum evento cadastrado."
            actions={{
              onEdit: (row) => router.visit(`/evento/editar/${row.id}`),
              onDelete: handleDelete,
            }}
            pagination={{
              currentPage: page,
              totalPages: 1,
              onPageChange: setPage,
            }}
          />  
        </CCardBody>
      </CCard>
    </DefaultLayout>
  )
}

export default Eventos
