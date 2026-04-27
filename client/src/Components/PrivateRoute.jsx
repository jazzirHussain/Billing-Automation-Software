import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from '../Redux/Reducers/authReducer';
import callApi from '../Helper/callApi';
import SidebarComp from './SidebarComp';

const PrivateRoute = () => {
  const isLoggedIn = useSelector(state => state.user.isLoggedIn);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) checkAuth()
    // eslint-disable-next-line
  }, [isLoggedIn]);

  const checkAuth = async () => {
    try {
      const response = await callApi('auth/status',{},'get');
      if(response.authenticated){
        dispatch(login(response.user));
      }else{
        dispatch(logout());
        navigate('/login');
      }
    } catch (error) {
      console.error(error);
      dispatch(logout());
      navigate('/login');
    }
  };

  if (isLoggedIn) {
    return <>
    <SidebarComp />
    <Outlet />
    </>;
  }
  
};

export default PrivateRoute;