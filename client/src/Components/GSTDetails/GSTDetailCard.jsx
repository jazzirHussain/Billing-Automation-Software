import { Card, CardContent, Typography } from '@mui/material'
import React from 'react'

function GSTDetailCard({row, showStatus, onClick}) {
  return (
    <Card onClick={onClick} sx={{ marginBottom: 1 }}>
      <CardContent sx={{ textAlign: 'left' }}>
        <Typography variant="h4" component="div" >
          {row.tradeName}
        </Typography>
        <Typography sx={{ mb: 1.5 }} color="secondary">
          {row.gstin}
        </Typography>
        {showStatus && row.swiftStatus ? <Typography variant="h5" color='primary'> Enabled </Typography> : <Typography color='danger.main' variant="h5"> Disabled </Typography>}

      </CardContent>
      {/* <CardActions>
      <Button size="small">Learn More</Button>
    </CardActions> */}
    </Card>
  )
}

export default GSTDetailCard