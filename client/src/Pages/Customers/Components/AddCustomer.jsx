import React, { Suspense, lazy, useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { addCustomerThunk } from '../../../Redux/Reducers/customerReducer';
import useModal from '../../../Hooks/useModal';
import { Skeleton } from '@mui/material';
import CustomModal from '../../../Components/Mui/CustomModal';

const GstDetailsForm = lazy(() => import('./../../../Components/Common/GstDetailsForm'))

function AddCustomer() {

  const dispatch = useDispatch()
  const { isOpenModal, onOpenModal } = useModal()

  useEffect(() => {
    onOpenModal()
  }, [])

  const onClose = () => {
    window.history.back()
  }

  const addCustomer = (customer) => {
    dispatch(addCustomerThunk(customer))
    onClose()
  }

  return (
    <CustomModal
      isOpenModal={isOpenModal}
      onCloseModal={onClose}
      modalProps={{ title: 'New Customer' }}
    >
      <Suspense fallback={<Skeleton />}>
        <GstDetailsForm onCloseModal={onClose} submitAction={addCustomer} />
      </Suspense>
    </CustomModal>
  )
}

export default AddCustomer