import React from 'react'
import TransactionDetails from './Components/TransactionDetails'
import { Stack, useMediaQuery } from '@mui/material'
import ToAddressDetails from './Components/ToAddressDetails'
import TransportationDetails from './Components/TransportationDetails'

function EwaybillGenForm() {

  const isMobile = useMediaQuery('(max-width: 800px)');

  return (
    <Stack width='100%' gap={3}>
      <TransactionDetails />
      <Stack direction={isMobile ? 'column' : 'row'} gap={2}>
        <ToAddressDetails />
        <TransportationDetails />
      </Stack>
    </Stack>
  )
}

export default EwaybillGenForm