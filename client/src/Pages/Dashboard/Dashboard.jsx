import React from 'react'
import callApi from '../../Helper/callApi'
import { useDispatch } from 'react-redux';
import { Box } from '@mui/material';
import { useProSidebar } from 'react-pro-sidebar';
import { login } from '../../Redux/Reducers/authReducer';

function Dashboard() {
  
  const dispatch = useDispatch();
  const { toggleSidebar, broken } = useProSidebar();

  const handleLogOut = ()=>{
    callApi('auth/logout')
    dispatch(login());
  }
  return (
    <Box>
      Dashboard
      <button onClick={handleLogOut}>Logout</button>
      <div>
          {broken && (
            <button className="sb-button" onClick={() => toggleSidebar()}>
              Toggle
            </button>
          )}
        </div>
    </Box>
  )
}

export default Dashboard