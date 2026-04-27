import { Box } from '@mui/material'
import React from 'react'

function OverflowBox({children}) {
  return (
    <Box width={'100%'} padding={3} height={'100vh'} overflow={'auto'}>
      {children}
    </Box>
  )
}

export default OverflowBox