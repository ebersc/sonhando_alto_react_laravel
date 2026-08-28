import { CCard, CCardBody, CCardHeader } from '@coreui/react'
import DefaultLayout from '../../Components/layout/DefaultLayout'

export default function Eventos({ eventos }) {

  return (
    <DefaultLayout>
      <CCard className='mb-4'>
        <CCardHeader className='bg-primary text-white d-flex justify-content-between align-items-center'>
          Home
        </CCardHeader>
        <CCardBody>
          
        </CCardBody>
      </CCard>
    </DefaultLayout>
  )
};
