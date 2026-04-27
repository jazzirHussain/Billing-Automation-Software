import { Button, Stack, Typography } from '@mui/material'
import React from 'react'
import ErrorIcon from '@mui/icons-material/Error';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CircleLoader from './CircleLoader';

function ErrorPage({ errorMessage, redirectLink, redirectText, action }) {

  const isLoading = useSelector(state => (state.global.isLoaderVisible.global))

  return (
    <Stack alignItems='center' justifyContent='center' spacing={3} width='100%'>
      <ErrorIcon sx={{ fontSize: '40px' }} color='secondary' />
      <Typography variant='h2' fontWeight='bold'>{errorMessage || 'An error occured. Please try again later !'}</Typography>
      {action ?
        <Button
          variant="contained"
          sx={{ mt: 3, mb: 2, fontWeight: 'bold', letterSpacing: '2px' }}
          color='secondary'
          onClick={action}
        >
          <CircleLoader isLoading={isLoading} />
          &nbsp;
          {redirectText || 'Try Again'}
        </Button>
        :
        <Button
          variant="contained"
          sx={{ mt: 3, mb: 2, fontWeight: 'bold', letterSpacing: '2px' }}
          color='secondary'
        >
          <Link to={redirectLink}>{redirectText || 'Try Again'}</Link>
        </Button>
      }
    </Stack>
  )
}

export default ErrorPage