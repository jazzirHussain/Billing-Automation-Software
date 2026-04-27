import { useSnackbar } from 'notistack'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setAlert } from '../../Redux/Reducers/globalReducer'

function Alert() {

  const alert = useSelector(state => state.global.alert)
  const {enqueueSnackbar} = useSnackbar()
  const dispatch = useDispatch()

  useEffect(() => {
    if(alert.message){
      enqueueSnackbar(alert.message, {variant: alert.variant})
      dispatch(setAlert({}))
    }
    // eslint-disable-next-line
  }, [alert])
  

  return (<></>)
}

export default Alert