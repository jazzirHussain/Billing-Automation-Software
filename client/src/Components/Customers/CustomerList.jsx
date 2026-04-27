import React, { useEffect, useState } from 'react'
import { getAllCustomers } from '../../Redux/Reducers/customerReducer';
import { useDispatch } from 'react-redux';
import { Box, Skeleton, Typography } from '@mui/material';
import { hideLoader } from '../../Redux/Reducers/globalReducer';
import ErrorPage from '../Common/ErrorPage';
import InfiniteScroll from 'react-infinite-scroll-component';
import Boundary from '../Common/Boundary';

function CustomerList(props) {
  const {
    customers, isLoading, requestStatus, children
  } = props;

  const dispatch = useDispatch();
  const [fetching, setFetching] = useState(false)

  const fetchCustomers = () => {
    setFetching(true)
    if (!fetching) dispatch(getAllCustomers());
  };

  useEffect(() => {
    if (customers.items.length === 0 || !customers.lastRefKey) {
      fetchCustomers();
    }

    window.scrollTo(0, 0);
    return () => dispatch(hideLoader());
  }, []);

  useEffect(() => {
    setFetching(false);
  }, [customers.lastRefKey]);

  if (customers.items.length === 0 && requestStatus) {
    return (
      <ErrorPage action={fetchCustomers} />
    );
  }

  if (customers.items.length === 0 && !isLoading) {
    return (
      <p>No customers found</p>
    );
  }
  return (
    <Boundary>
      {children}
    </Boundary>

    // <InfiniteScroll
    //   dataLength={customers.items.length}
    //   next={fetchCustomers}
    //   hasMore={customers.lastRefKey < customers.total}
    //   loader={<Skeleton sx={{ marginTop: '5px', marginBottom: '5px' }} />}
    //   style={{ overflow: 'auto' }}
    // >
    //   {children}
    // </InfiniteScroll >
  )
}

export default CustomerList