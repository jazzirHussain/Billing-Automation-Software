import { Grid, Paper, Typography } from '@mui/material'
import React, { useState } from 'react'
import FieldGenerator from '../../../../Components/Common/FieldGenerator';
import ewaybillFields from '../../../../Constants/Fields/ewaybillFields';

function TransactionDetails() {

  const [formData, setFormData] = useState({})
  return (
    <Paper sx={{width:'100%', padding:3}}>
      <Typography variant='h3' textAlign={'start'} mb={2}>Transaction Details</Typography>
      <Grid container spacing={2}>
        <FieldGenerator formFields={ewaybillFields.transactionDetails} formData={formData} setFormData={setFormData} />
      </Grid>
    </Paper>
  )
}

export default TransactionDetails