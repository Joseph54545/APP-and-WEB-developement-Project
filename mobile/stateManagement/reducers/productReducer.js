import { createReducer } from '@reduxjs/toolkit';

export const productReducer = createReducer(
  {
    products: [],
    product: {
      images: [], // Ensures images is always an array
    },
    loading: false,
    inStock: 0,
    outOfStock: 0,
    error: null,
    message: null,
  },
  (builder) => {
    builder
      .addCase('getAllProductRequest', (state) => {
        state.loading = true;
      })
      .addCase('getAdminProductRequest', (state) => {
        state.loading = true;
      })
      .addCase('getProductDetailRequest', (state) => {
        state.loading = true;
      });

    builder
      .addCase('getAllProductSuccess', (state, action) => {
        state.loading = false;
        state.products = action.payload || []; // Ensure products is always an array
      })
      .addCase('getAdminProductSuccess', (state, action) => {
        state.loading = false;
        state.products = action.payload.products || [];
        state.inStock = action.payload.inStock || 0;
        state.outOfStock = action.payload.outOfStock || 0;
      })
      .addCase('getProductDetailSuccess', (state, action) => {
        state.loading = false;
        state.product = {
          ...action.payload,
          images: Array.isArray(action.payload?.images) ? action.payload.images : [], // Ensures images is always an array
        };
      });

    builder
      .addCase('getAllProductFail', (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase('getAdminProductFail', (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase('getProductDetailFail', (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase('clearError', (state) => {
        state.error = null;
      })
      .addCase('clearMessage', (state) => {
        state.message = null;
      });
  }
);
