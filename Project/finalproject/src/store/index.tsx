// src/store/index.tsx
import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productSlice';

// รวม reducer 
const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
