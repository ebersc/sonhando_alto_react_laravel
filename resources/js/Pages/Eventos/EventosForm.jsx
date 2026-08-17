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

const EventosForm = ({ id, evento }) => {
  const isEditMode = !!id || !!evento
  const MySwal = withReactContent(Swal)

  const [formData, setFormData] = useState({
    nome: '',
    cliente: '',
    data: '',
    hora: '',
    local: '',
    valor: '',
    status: 'pendente',
    descricao: '',
  })

  useEffect(() => {
    if (isEditMode) {
      if (evento) {
        setFormData(evento)
      } else {
        setFormData({
          nome: 'Festa de Casamento - João e Maria',
          cliente: 'João Silva',
          data: '2026-09-12',
          hora: '18:00',
          local: 'Salão de Festas Solar do Bosque',
          valor: '15000',
          status: 'aprovado',
          descricao: 'Casamento com buffet completo e decoração rústica.',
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
    try {
      if (isEditMode) {
        await new Promise((resolve) => setTimeout(resolve, 800))
        MySwal.fire({
          title: 'Sucesso!',
          text: 'Evento atualizado com sucesso!',
          icon: 'success',
          confirmButtonText: 'OK',
        })
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800))
        MySwal.fire({
          title: 'Sucesso!',
          text: 'Evento criado com sucesso!',
          icon: 'success',
          confirmButtonText: 'OK',
        })
      }
      router.visit('/eventos')
    } catch (error) {
      MySwal.fire({
        title: 'Erro!',
        text: 'Erro ao salvar evento.',
        icon: 'error',
        confirmButtonText: 'OK',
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
                <CFormLabel htmlFor="nome">Nome do Evento</CFormLabel>
                <CFormInput
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Ex: Aniversário de 15 anos"
                  required
                />
              </CCol>
              <CCol md={6}>
                <CFormLabel htmlFor="cliente">Cliente</CFormLabel>
                <CFormInput
                  type="text"
                  id="cliente"
                  name="cliente"
                  value={formData.cliente}
                  onChange={handleChange}
                  placeholder="Nome do cliente solicitante"
                  required
                />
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
                  name="hora"
                  value={formData.hora}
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
                  <option value="pendente">Pendente</option>
                  <option value="aprovado">Aprovado</option>
                  <option value="reprovado">Reprovado</option>
                </CFormSelect>
              </CCol>
            </CRow>

            <CRow className="mb-4">
              <CCol xs={12}>
                <CFormLabel htmlFor="descricao">Descrição / Observações</CFormLabel>
                <CFormTextarea
                  id="descricao"
                  name="descricao"
                  rows={3}
                  value={formData.descricao}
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
