import { Box, Chip, Stack, Typography, useMediaQuery } from '@mui/material'
import React from 'react'
import { useSelector } from 'react-redux';

function ProfileSection() {
  const matches = useMediaQuery('(min-width:600px)');
  const user = useSelector(state => state.user.user)
  return (
    <Box width='100%' >
      <Typography variant='h2' padding='10px'  paddingLeft={0} textAlign='start'  borderBottom={1} borderColor='grey.500'>Profile</Typography>
      <Stack gap={3} paddingTop={3} sx={{width:matches ? '50%':'100%'}}>
        <Stack direction='row' justifyContent={'space-between'} alignItems={'center'}>
          <Typography fontWeight='bold' width='50%' textAlign='start'>Email</Typography>
          <Typography color='grey.200'>{user.email}</Typography>
        </Stack>
        <Stack direction='row' justifyContent={'space-between'} alignItems={'center'}>
          <Typography fontWeight='bold' width='50%' textAlign='start'>Username</Typography>
          <Typography color='grey.200'>{user.username}</Typography>
        </Stack>
        <Stack direction='row' justifyContent={'space-between'} alignItems={'center'}>
          <Typography fontWeight='bold' width='50%' textAlign='start'>Plan</Typography>
          <Typography color='grey.200' paddingRight={1}>{user.plan?.name || 'No Plan Available'}</Typography>
          <Chip color='secondary' label="Active" size='small' />
        </Stack>
      </Stack>
    </Box>
  )
}

export default ProfileSection