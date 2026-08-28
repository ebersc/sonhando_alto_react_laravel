import React, { useState, useEffect } from 'react'
import { router } from '@inertiajs/react'
import {
  CCard,
  CCardHeader,
  CCardBody,
  CForm,
  CRow,
  CCol,
  CFormLabel,
  CFormInput,
  CFormSelect,
  CFormTextarea,
  CButton,
} from '@coreui/react'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import DefaultLayout from '../../Components/layout/DefaultLayout'

const EventosForm = ({ id, evento, clientes = [] }) => {
  const isEditMode = !!id || !!evento
  const MySwal = withReactContent(Swal)

  const [formData, setFormData] = useState({
    descricao_evento: '',
    cliente_id: '',
    data: '',
    horario: '',
    local: '',
    valor: '',
    status: '1',
    observacao: '',
    id: ''
  })

  useEffect(() => {
    if (isEditMode) {
      if (evento) {
        setFormData({
          descricao_evento: evento.descricao_evento || '',
          cliente_id: evento.cliente_id || '',
          data: evento.data || '',
          horario: evento.horario?.slice(0, 5) || '',
          local: evento.local || '',
          valor: evento.valor || '',
          status: String(evento.status || '1'),
          observacao: evento.observacao || '',
          id: evento.id || null
        })
      }
    }
  }, [id, evento, isEditMode])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if(isEditMode){
      router.put('/eventos', formData, {
        onSuccess: () => MySwal.fire({
          title: 'Sucesso!',
          text: 'Evento criado com sucesso!',
          icon: 'success',
          confirmButtonText: 'OK',
        }),
        onError: () => MySwal.fire({
          title: 'Erro!',
          text: 'Confira os campos e tente novamente.',
          icon: 'error',
          confirmButtonText: 'OK',
        }),
      });
    }else{
      router.post('/eventos', formData, {
      onSuccess: () => MySwal.fire({
        title: 'Sucesso!',
        text: 'Evento criado com sucesso!',
        icon: 'success',
        confirmButtonText: 'OK',
      }),
      onError: () => MySwal.fire({
        title: 'Erro!',
        text: 'Confira os campos e tente novamente.',
        icon: 'error',
        confirmButtonText: 'OK',
      }),
    })
    }
  }

  const handleCancel = () => {
    router.visit('/eventos')
  }

  return (
    <DefaultLayout>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>{isEditMode ? 'Editar Evento' : 'Cadastrar Evento'}</strong>
        </CCardHeader>
        <CCardBody>
          <CForm onSubmit={handleSubmit}>
            <CRow className="mb-3">
              <CCol md={6}>
                <CFormLabel htmlFor="descricao_evento">Nome do Evento</CFormLabel>
                <CFormInput
                  type="text"
                  id="descricao_evento"
                  name="descricao_evento"
                  value={formData.descricao_evento}
                  onChange={handleChange}
                  placeholder="Ex: Aniversário de 15 anos"
                  required
                />
                <CFormInput type="hidden" name="evento_id" id="evento_id" value={formData.id} onChange={handleChange} />
              </CCol>
              <CCol md={6}>
                <CFormLabel htmlFor="cliente_id">Cliente</CFormLabel>
                <CFormSelect
                  id="cliente_id"
                  name="cliente_id"
                  value={formData.cliente_id}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecione um cliente</option>
                  {clientes.map((cliente) => (
                    <option key={cliente.id} value={cliente.id}>{cliente.nome}</option>
                  ))}
                </CFormSelect>
              </CCol>
            </CRow>

            <CRow className="mb-3">
              <CCol md={4}>
                <CFormLabel htmlFor="data">Data</CFormLabel>
                <CFormInput
                  type="date"
                  id="data"
                  name="data"
                  value={formData.data}
                  onChange={handleChange}
                  required
                />
              </CCol>
              <CCol md={4}>
                <CFormLabel htmlFor="hora">Horário</CFormLabel>
                <CFormInput
                  type="time"
                  id="hora"
                  name="horario"
                  value={formData.horario}
                  onChange={handleChange}
                  required
                />
              </CCol>
              <CCol md={4}>
                <CFormLabel htmlFor="valor">Valor (R$)</CFormLabel>
                <CFormInput
                  type="number"
                  id="valor"
                  name="valor"
                  value={formData.valor}
                  onChange={handleChange}
                  placeholder="Ex: 8500"
                />
              </CCol>
            </CRow>

            <CRow className="mb-3">
              <CCol md={8}>
                <CFormLabel htmlFor="local">Local</CFormLabel>
                <CFormInput
                  type="text"
                  id="local"
                  name="local"
                  value={formData.local}
                  onChange={handleChange}
                  placeholder="Endereço ou nome do local do evento"
                />
              </CCol>
              <CCol md={4}>
                <CFormLabel htmlFor="status">Status</CFormLabel>
                <CFormSelect
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="1">Pendente</option>
                  <option value="2">Aprovado</option>
                  <option value="3">Reprovado</option>
                </CFormSelect>
              </CCol>
            </CRow>

            <CRow className="mb-4">
              <CCol xs={12}>
                <CFormLabel htmlFor="descricao">Descrição / Observações</CFormLabel>
                <CFormTextarea
                  id="descricao"
                  name="observacao"
                  rows={3}
                  value={formData.observacao}
                  onChange={handleChange}
                  placeholder="Detalhes sobre decoração, itens especiais, observações contratuais, etc."
                />
              </CCol>
            </CRow>

            <div className="d-flex justify-content-end gap-2">
              <CButton color="secondary" type="button" onClick={handleCancel}>
                Cancelar
              </CButton>
              <CButton color="primary" type="submit">
                {isEditMode ? 'Salvar Alterações' : 'Cadastrar Evento'}
              </CButton>
            </div>
          </CForm>
        </CCardBody>
      </CCard>
    </DefaultLayout>
  )
}

export default EventosForm
