import React from 'react'
import PropTypes from 'prop-types'
import {
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CSpinner,
  CButton,
  CButtonGroup,
  CPagination,
  CPaginationItem,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPencil, cilTrash, cilOptions } from '@coreui/icons'

/**
 * Tabela universal e dinâmica baseada em CTable.
 *
 * columns: [
 *   { key: 'nome', label: 'Nome', render: (value, row) => JSX (opcional) }
 * ]
 * data: array de objetos
 * actions: { onEdit, onDelete, custom: [{ icon, onClick, color, title }] }
 */
const UniversalTable = ({
  columns,
  data,
  loading,
  emptyMessage,
  actions,
  hover,
  striped,
  responsive,
  bordered,
  small,
  align,
  pagination,
}) => {
  const getValue = (row, key) => {
    // suporta chaves aninhadas tipo "cliente.nome"
    return key.split('.').reduce((acc, part) => acc?.[part], row)
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <CSpinner color="primary" />
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center text-medium-emphasis py-5">
        {emptyMessage || 'Nenhum registro encontrado.'}
      </div>
    )
  }

  return (
    <>
      <CTable
        hover={hover}
        striped={striped}
        responsive={responsive}
        bordered={bordered}
        small={small}
        align={align}
      >
        <CTableHead>
          <CTableRow>
            {columns.map((col) => (
              <CTableHeaderCell key={col.key} scope="col">
                {col.label}
              </CTableHeaderCell>
            ))}
            {actions && <CTableHeaderCell scope="col">Ações</CTableHeaderCell>}
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {data.map((row, rowIndex) => (
            <CTableRow key={row.id ?? rowIndex}>
              {columns.map((col) => (
                <CTableDataCell key={col.key}>
                  {col.render
                    ? col.render(getValue(row, col.key), row)
                    : getValue(row, col.key)}
                </CTableDataCell>
              ))}
              {actions && (
                <CTableDataCell>
                  <CButtonGroup size="sm">
                    {actions.onEdit && (
                      <CButton
                        color="info"
                        variant="outline"
                        onClick={() => actions.onEdit(row)}
                        title="Editar"
                      >
                        <CIcon icon={cilPencil} />
                      </CButton>
                    )}
                    {actions.onDelete && (
                      <CButton
                        color="danger"
                        variant="outline"
                        onClick={() => actions.onDelete(row)}
                        title="Excluir"
                      >
                        <CIcon icon={cilTrash} />
                      </CButton>
                    )}
                    {actions.custom?.map((custom, i) => (
                      <CButton
                        key={i}
                        color={custom.color || 'secondary'}
                        variant="outline"
                        onClick={() => custom.onClick(row)}
                        title={custom.title || ''}
                      >
                        <CIcon icon={custom.icon || cilOptions} />
                      </CButton>
                    ))}
                  </CButtonGroup>
                </CTableDataCell>
              )}
            </CTableRow>
          ))}
        </CTableBody>
      </CTable>

      {pagination && (
        <CPagination align="center" aria-label="Paginação">
          <CPaginationItem
            disabled={pagination.currentPage === 1}
            onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
          >
            Anterior
          </CPaginationItem>
          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
            (page) => (
              <CPaginationItem
                key={page}
                active={page === pagination.currentPage}
                onClick={() => pagination.onPageChange(page)}
              >
                {page}
              </CPaginationItem>
            ),
          )}
          <CPaginationItem
            disabled={pagination.currentPage === pagination.totalPages}
            onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
          >
            Próxima
          </CPaginationItem>
        </CPagination>
      )}
    </>
  )
}

UniversalTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      render: PropTypes.func,
    }),
  ).isRequired,
  data: PropTypes.array,
  loading: PropTypes.bool,
  emptyMessage: PropTypes.string,
  actions: PropTypes.shape({
    onEdit: PropTypes.func,
    onDelete: PropTypes.func,
    custom: PropTypes.array,
  }),
  hover: PropTypes.bool,
  striped: PropTypes.bool,
  responsive: PropTypes.bool,
  bordered: PropTypes.bool,
  small: PropTypes.bool,
  align: PropTypes.string,
  pagination: PropTypes.shape({
    currentPage: PropTypes.number.isRequired,
    totalPages: PropTypes.number.isRequired,
    onPageChange: PropTypes.func.isRequired,
  }),
}

UniversalTable.defaultProps = {
  hover: true,
  striped: false,
  responsive: true,
  bordered: false,
  small: false,
}

export default UniversalTable