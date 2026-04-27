import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { getAllProducts } from '../../../Redux/Reducers/productReducer';
import ErrorPage from '../../../Components/Common/ErrorPage';
import Boundary from '../../../Components/Common/Boundary';

function ProductList(props) {
  const {
    products, isLoading, requestStatus, children
  } = props;

  const dispatch = useDispatch();
  const [fetching, setFetching] = useState(false)

  const fetchProducts = () => {
    setFetching(true)
    if (!fetching) dispatch(getAllProducts());
  };

  useEffect(() => {
    if (products.items.length === 0 || !products.lastRefKey) {
      fetchProducts();
    }

    window.scrollTo(0, 0);
    return () => dispatch(hideLoader());
  }, []);

  useEffect(() => {
    setFetching(false);
  }, [products.lastRefKey]);

  if (products.items.length === 0 && requestStatus) {
    return (
      <ErrorPage action={fetchProducts} />
    );
  }

  if (products.items.length === 0 && !isLoading) {
    return (
      <p>No products found</p>
    );
  }
  return (
    <Boundary>
      {children}
    </Boundary>
  )
}

export default ProductList