import { Grid, Paper, Typography } from '@mui/material'
import React, { useState } from 'react'
import ewaybillFields from '../../../../Constants/Fields/ewaybillFields'
import FieldGenerator from '../../../../Components/Common/FieldGenerator'

function TransportationDetails() {

  const [formData, setFormData] = useState({})

  return (
    <Paper sx={{  padding: 3 }}>
      <Typography variant='h3' textAlign={'start'} mb={2}>Transportation Details</Typography>
      <Grid container spacing={2}>
        <FieldGenerator formFields={ewaybillFields.transportationDetails} formData={formData} setFormData={setFormData} />
      </Grid>
    </Paper>
  )
}

export default TransportationDetails