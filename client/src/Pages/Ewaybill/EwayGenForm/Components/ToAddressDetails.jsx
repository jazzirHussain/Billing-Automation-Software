import React, { useState } from 'react'
import ewaybillFields from '../../../../Constants/Fields/ewaybillFields'
import { Grid, Paper, Typography } from '@mui/material'
import FieldGenerator from '../../../../Components/Common/FieldGenerator'

function ToAddressDetails() {

  const [formData, setFormData] = useState({})
  // const isMobile = useMediaQuery('(max-width: 600px)');


  return (
    <Paper sx={{  padding: 3 }}>
      <Typography variant='h3' textAlign={'start'} mb={2}>Bill To</Typography>
      <Grid container spacing={2}>
        <FieldGenerator formFields={ewaybillFields.toAddressDetails} formData={formData} setFormData={setFormData} />
      </Grid>
    </Paper>
  )
}

export default ToAddressDetails