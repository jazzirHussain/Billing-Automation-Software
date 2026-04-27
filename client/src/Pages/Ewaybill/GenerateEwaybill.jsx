// import { Box } from '@mui/material';
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import ErrorPage from '../../Components/Common/ErrorPage';
import { errorMessages } from '../../Constants/errorMessages';
import EwaybillGenForm from './EwayGenForm/EwaybillGenForm';
import OverflowBox from '../../Components/Common/OverflowBox';
import { useProSidebar } from 'react-pro-sidebar';

function GenerateEwaybill() {

  const userDetails = useSelector(state => state.user.user)
  const { collapseSidebar } = useProSidebar();

  useEffect(() => {
    collapseSidebar()
    // eslint-disable-next-line
  }, [])
  

  if(userDetails.gstins.length === 0){
    return (
      <ErrorPage errorMessage={errorMessages.noGSTin} redirectText='Add GSTin' redirectLink='/profile' />
    )
  }else{
    return (
      <OverflowBox>
        <EwaybillGenForm />
      </OverflowBox>
    )
  }
}

export default GenerateEwaybill