import { Box, Stack, Typography, useMediaQuery } from '@mui/material'
import React from 'react'
import CustomerTable from './Components/CustomerTable'
import OverflowBox from '../../Components/Common/OverflowBox'
import useDocumentTitle from '../../Hooks/useDocumentTitle'
import AddButton from '../../Components/ModalToggleButtons/AddButton'
import { useSelector } from 'react-redux'
import Boundary from '../../Components/Common/Boundary'
import { Route, Routes } from 'react-router-dom'
import CustomerDetails from './Components/CustomerDetails'
import EditCustomer from './Components/EditCustomer'
import CustomerList from '../../Components/Customers/CustomerList'
import CustomerCards from './Components/CustomerCards'
import AddCustomer from './Components/AddCustomer'

function Customers() {
  useDocumentTitle('Customers - swfitGST')
  const isMobile = useMediaQuery('(max-width: 700px)');

  const store = useSelector(state => ({
    customers: state.customer,
    customerItems: state.customer.items,
    isLoading: state.global.isLoaderVisible.global,
    requestStatus: state.global.requestStatus
  }))
  return (
    <Boundary>
      <Box width={'100%'} overflow={'auto'}>
        <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'} p={3}>
          <Typography variant='h2' padding='10px' paddingLeft={0} textAlign='start' borderBottom={1} borderColor='grey.500'>Customers</Typography>
          <AddButton />
        </Stack>

        <CustomerList {...store} >
          {isMobile ?
            <CustomerCards customers={store.customerItems} />
            :
            <CustomerTable {...store} />
          }
        </CustomerList>

      </Box>
      <Routes>
        <Route path=':gstin' element={<CustomerDetails />} />
        <Route path='edit/:gstin' element={<EditCustomer />} />
        <Route path='add' element={<AddCustomer />} />
      </Routes>
    </Boundary>
  )
}

export default Customers