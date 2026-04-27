import React, { Suspense, lazy, useEffect } from 'react'
import CustomDrawer from '../../../Components/Mui/CustomDrawer'
import useDrawer from '../../../Hooks/useDrawer'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import Boundary from '../../../Components/Common/Boundary'
import { getCustomerByGstin } from '../../../Redux/Reducers/customerReducer';
import { Box, Skeleton, Stack } from '@mui/material';
import ErrorPage from '../../../Components/Common/ErrorPage';

const DetailsTab = lazy(()=> import('./DetailsTab'))

function CustomerDetails() {
  const { isDrawerOpen, onOpenDrawer, onCloseDrawer } = useDrawer()
  const nav = useNavigate()
  const { gstin } = useParams()
  const dispatch = useDispatch()

  const { customer, customers, isLoading } = useSelector(state => ({
    customer: state.customer.item,
    customers: state.customer.items,
    isLoading: state.global.isLoaderVisible.global
  }))

  useEffect(() => {
    dispatch(getCustomerByGstin(gstin))
  }, [customers])

  useEffect(() => {
    onOpenDrawer()

    return () => {
      onCloseDrawer()
    }
  }, [])


  return (
    <Boundary>
      <CustomDrawer
        isDrawerOpen={isDrawerOpen}
        onCloseDrawer={() => { nav('/customers') }}
      >
        {Object.keys(customer).length === 0 ?
          isLoading ?
            <Loader />
            :
            <InvalidGst />
          :
          <Suspense fallback={<Loader />}>
            <DetailsTab customer={customer} />
          </Suspense>
        }

      </CustomDrawer>
    </Boundary>
  )
}

export default CustomerDetails

const InvalidGst = () => {

  const nav = useNavigate()
  return (
    <Stack p={5} justifyContent={'center'} height={'100vh'}>
      <ErrorPage errorMessage={'Invalid GSTin'} redirectText={'Close'} action={() => (nav('/customers'))} />
    </Stack>
  )
}

const Loader = () => {
  return (
    <Box p={5}>
      <Skeleton variant='circular' width={'100px'} height={'100px'} />
      <br />
      <Skeleton variant='rounded' height={'3em'} />
      <br />
      <Skeleton variant='rounded' height={'3em'} />
    </Box>
  )
}