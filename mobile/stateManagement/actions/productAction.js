import axios from 'axios';
import { server } from '../store';
import Toast from 'react-native-toast-message';

export const getAllProduct = (keyword = '', category = '') => async (dispatch) => {
  try {
    dispatch({ type: 'getAllProductRequest' });

    let theUrl = `${server}/product/all?keyword=${encodeURIComponent(keyword)}`;

    if (category) {
      theUrl += `&category=${encodeURIComponent(category)}`;
    }

    const { data } = await axios.get(theUrl, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    dispatch({ type: 'getAllProductSuccess', payload: data.products || [] }); // Ensure it's always an array
  } catch (error) {
    const errMessage = error.response?.data?.errmessage || 'Something went wrong!';
    dispatch({ type: 'getAllProductFail', payload: errMessage });

    Toast.show({
      type: 'error',
      text1: errMessage,
    });
  }
};

export const getAdminProduct = () => async (dispatch) => {
  try {
    dispatch({ type: 'getAdminProductRequest' });

    const { data } = await axios.get(`${server}/product/admin`, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    dispatch({
      type: 'getAdminProductSuccess',
      payload: {
        products: data.products || [],
        inStock: data.inStock || 0,
        outOfStock: data.outOfStock || 0,
      },
    });
  } catch (error) {
    const errMessage = error.response?.data?.errmessage || 'Something went wrong!';
    dispatch({ type: 'getAdminProductFail', payload: errMessage });

    Toast.show({
      type: 'error',
      text1: errMessage,
    });
  }
};

export const getProductDetail = (id) => async (dispatch) => {
  try {
    dispatch({ type: 'getProductDetailRequest' });

    const { data } = await axios.get(`${server}/product/productbyid/${id}`, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    dispatch({
      type: 'getProductDetailSuccess',
      payload: {
        ...data.product,
        images: Array.isArray(data.product?.images) ? data.product.images : [], // Ensure images is always an array
      },
    });
  } catch (error) {
    const errMessage = error.response?.data?.errmessage || 'Something went wrong!';
    dispatch({ type: 'getProductDetailFail', payload: errMessage });

    Toast.show({
      type: 'error',
      text1: errMessage,
    });
  }
};
