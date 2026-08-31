import React, { useState } from 'react'
import { router } from '@inertiajs/react'
import { CBadge, CButton, CCard, CCardBody, CCardHeader } from '@coreui/react'
import UniversalTable from '../../Components/UniversalTable'
import CIcon from '@coreui/icons-react'
import { cilCalendar, cilPlus } from '@coreui/icons'
import DefaultLayout from '../../Components/layout/DefaultLayout'
import withReactContent from 'sweetalert2-react-content'
import Swal from 'sweetalert2'

export default function Eventos({ eventos }) {
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const MySwal = withReactContent(Swal)

  const handleDelete = (row) => {
    MySwal.fire({
      title: 'Deseja realmente excluir esse evento?',
      text: '',
      icon: 'question',
      showConfirmButton: true,
      confirmButtonText: 'Sim',
      showCancelButton: true,
      cancelButtonText: 'Não',
    }).then((response) => {
      if (response.isConfirmed) {
        // Garantindo acesso ao ID (row.id)
        const id_evento = row.id || row

        router.delete(`/eventos/${id_evento}`, {
          preserveScroll: true,
          onSuccess: () => {
            MySwal.fire({
              title: 'Sucesso!',
              text: 'Evento excluído com sucesso.',
              icon: 'success',
            })
          },
          onError: () => {
            MySwal.fire({
              title: 'Erro!',
              text: 'Não foi possível excluir o evento.',
              icon: 'error',
            })
          },
        })
      }
    })
  }

  const columns = [
    { key: 'id', label: '#' },
    { key: 'cliente.nome', label: 'Cliente' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <CBadge color={value == 1 ? 'success' : value === 2 ? 'warning' : 'danger'}>
          {value == 2 ? 'Aprovado' : value == 1 ? 'Pendente' : 'Recusado'}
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
      <CCard className="mb-4">
        <CCardHeader className="bg-primary text-white d-flex justify-content-between align-items-center">
          <div>
            <CIcon icon={cilCalendar} className="me-2" />
            <strong>Eventos</strong>
          </div>
          <CButton color="dark" onClick={() => router.visit('/evento/cadastro')}>
            <CIcon icon={cilPlus} className="me-2" />
            Novo Evento
          </CButton>
        </CCardHeader>
        <CCardBody>
          <UniversalTable
            columns={columns}
            data={eventos || []}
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