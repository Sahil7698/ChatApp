import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export interface productProps {
  id: number;
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface ProductState {
  productData: productProps[];
  isLoading: boolean;
  error: string | null;
}

const initaialState: ProductState = {
  productData: [],
  isLoading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk<
  productProps[],
  void,
  { rejectValue: string }
>('products/fetchProducts', async (_, thunkAPI) => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) throw new Error('Network request failed');

    const data = await response.json();

    // 💡 THE CRITICAL FIX: If you use a fallback API like dummyjson,
    // extract the array: data.products. For fakestoreapi, just return data.
    return data as productProps[];
  } catch (error: any) {
    // Passes the error message cleanly to your .rejected case below
    return thunkAPI.rejectWithValue(error.message || 'API failed');
  }
});

const productSlice = createSlice({
  name: 'product',
  initialState: initaialState,
  reducers: {},
  extraReducers: builder => {
    console.log(builder);
    builder.addCase(fetchProducts.pending, state => {
      // Only trigger the main loading spinner if we don't have cached data yet
      if (state.productData.length === 0) {
        state.isLoading = true;
      }
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.productData = action.payload;
      state.isLoading = false;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Something went wrong';
    });
  },
});

export default productSlice.reducer;
