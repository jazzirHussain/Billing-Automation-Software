import React from 'react'
import AddIcon from '@mui/icons-material/Add';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function AddButton() {

  const nav = useNavigate()

  return (
    <React.Fragment>
      <Button
        variant="contained"
        color='secondary'
        onClick={()=>(nav('add'))}
      >
        <AddIcon fontSize='small' /> new
      </Button>

    </React.Fragment>
  )
}

export default AddButton