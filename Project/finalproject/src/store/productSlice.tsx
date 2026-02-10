import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import type { RootState } from './index';

// ===== type สินค้า =====
export interface Product {
  id: number;
  name: string;
  brand: string | null;
  price: number;
  stock: number;
  size: number[] | null;
  image_url: string | null;
  description: string | null;
  updatedAt: string;
}

export interface NewProduct
  extends Omit<Product, 'id' | 'updatedAt'> {}

interface ProductState {
  items: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  items: [],
  loading: false,
  error: null,
};

// ===== base URL ของ backend =====
const BASE_URL =
  import.meta.env.VITE_API_BASE ?? 'http://localhost:3000';

// ===== Async thunk เรียก API โดยตรง =====
//Read
export const fetchProducts = createAsyncThunk<Product[], string | undefined>(
  'products/fetchAll',
  async (q) => {
    const url = q
      ? `${BASE_URL}/products?q=${encodeURIComponent(q)}`
      : `${BASE_URL}/products`;
    const res = await axios.get(url);
    return res.data;
  }
);

//Add
export const addProduct = createAsyncThunk<Product, NewProduct>(
  'products/add',
  async (payload) => {
    const res = await axios.post(`${BASE_URL}/products`, payload);
    return res.data;
  }
);

//Update
export const updateProduct = createAsyncThunk<Product, Product>(
  'products/update',
  async (payload) => {
    const res = await axios.put(`${BASE_URL}/products/${payload.id}`, payload);
    return res.data;
  }
);

//Delete
export const deleteProduct = createAsyncThunk<number, number>(
  'products/delete',
  async (id) => {
    await axios.delete(`${BASE_URL}/products/${id}`);
    return id;
  }
);

// ===== Slice =====
const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => {
      s.loading = true;
      s.error = null;
    })
      //โหลดสำเร็จ
      .addCase(fetchProducts.fulfilled, (s, a: PayloadAction<Product[]>) => {
        s.loading = false;
        s.items = a.payload;
      })
      //โหลดไม่สำเร็จ
      .addCase(fetchProducts.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message ?? 'โหลดข้อมูลสินค้าไม่สำเร็จ';
      })
      //Addสำเร็จ
      .addCase(addProduct.fulfilled, (s, a: PayloadAction<Product>) => {
        s.items.push(a.payload);
      })
      //Updateสำเร็จ
      .addCase(updateProduct.fulfilled, (s, a: PayloadAction<Product>) => {
        const i = s.items.findIndex((x) => x.id === a.payload.id);
        if (i !== -1) s.items[i] = a.payload;
      })//Deleteสำเร็จ
      .addCase(deleteProduct.fulfilled, (s, a: PayloadAction<number>) => {
        s.items = s.items.filter((x) => x.id !== a.payload);
      });
  },
});

export default productsSlice.reducer;

// ===== selectors =====
export const selectProducts = (s: RootState) => s.products.items;
export const selectProductsLoading = (s: RootState) => s.products.loading;
export const selectProductsError = (s: RootState) => s.products.error;