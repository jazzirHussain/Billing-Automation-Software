import { Box, Button, Stack, Typography, useMediaQuery } from '@mui/material'
import React from 'react'
import default_user from '../../../Assets/Images/default_user.png'
import ImageLoader from '../../../Components/Common/ImageLoader'
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';

function DetailsTab({ customer }) {
  const isMobile = useMediaQuery('(max-width: 700px)');
  const nav = useNavigate()

  const onEdit = ()=> nav('/customers/edit/'+customer._id)
  return (
    <Box p={isMobile ? 3 : 5}>
      <Stack direction={isMobile ? 'column' : 'row'} gap={3}>
        <Box width={isMobile ? '30%' : '20%'}>
          <ImageLoader
            src={default_user}
            alt={'Customer logo'}
            className={'drwaer-default-user-icon'}
          />
        </Box>
        <Box width={isMobile ? '100%' : '80%'}>
          <Stack gap={1}>
            <Box>
              <Typography variant='h3'>{customer.tradeName}</Typography>
              <Typography
                variant='p'
                fontWeight={'bold'}
                mt={.5}
                color='secondary'
                sx={{ cursor: 'pointer' }}
                onClick={()=>{navigator.clipboard.writeText(customer.gstin)}}
              >
                {customer.gstin}
              </Typography>
            </Box>
            <Typography variant='p' fontWeight={'bold'}>{customer.legalName}</Typography>
            <Box>
              <Typography variant='p'>{customer.address1}</Typography>
              <br />
              <Typography variant='p'>{customer.address2}</Typography>
            </Box>
          </Stack>
        </Box>
      </Stack>
      <Stack gap={2} direction={'row'} alignItems={'stretch'} mt={3}>
        <Button variant='contained' color='secondary' fullWidth onClick={onEdit}><ModeEditIcon fontSize='small' />&nbsp; Edit</Button>
        <Button variant='outlined' color='secondary' fullWidth><DeleteIcon fontSize='small' />&nbsp; Delete</Button>
      </Stack>
    </Box>
  )
}

export default DetailsTab