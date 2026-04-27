import React, { Suspense, lazy, useEffect } from 'react'
import useModal from '../../../Hooks/useModal'
import CustomModal from '../../../Components/Mui/CustomModal'
import { Skeleton } from '@mui/material'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { editCustomerByGstin, getCustomerByGstin } from '../../../Redux/Reducers/customerReducer'

const GstDetailsForm = lazy(()=> import('../../../Components/Common/GstDetailsForm'))

function EditCustomer() {
  const { isOpenModal, onOpenModal } = useModal()
  const {gstin} = useParams()
  const dispatch = useDispatch()

  const {customer, customers} = useSelector(state=> ({
    customer: state.customer.item,
    customers: state.customer.items
  }))

  useEffect(() => {
    onOpenModal()
  }, [])
  

  useEffect(() => {
    dispatch(getCustomerByGstin(gstin))
  }, [customers])
  
  const onCloseModal = ()=>{
    window.history.back()
  }

  const onEdit = (newData) =>{
    dispatch(editCustomerByGstin(newData))
  }

  return (
    <CustomModal
      isOpenModal={isOpenModal}
      onCloseModal={onCloseModal}
      modalProps={{ title: 'Edit Customer' }}
    >
      <Suspense fallback={<Skeleton />}>
        <GstDetailsForm onCloseModal={onCloseModal} customer={customer} submitAction={onEdit} />
      </Suspense>
    </CustomModal>
  )
}

export default EditCustomer