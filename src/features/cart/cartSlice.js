import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.find(item => item.id === action.payload.id);
      if (!existing) state.push({ ...action.payload, qty: 1 });
    },
    increase: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item) item.qty += 1;
    },
    decrease: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) return state.filter(i => i.id !== action.payload);
      }
    },
    removeItem: (state, action) => {
      return state.filter(i => i.id !== action.payload);
    },
  },
});

// Selectors
export const selectItemsArray = (state) => state.cart;
export const selectTotalQuantity = (state) =>
  state.cart.reduce((sum, item) => sum + item.qty, 0);
export const selectTotalCost = (state) =>
  state.cart.reduce((sum, item) => sum + item.qty * item.price, 0);
export const selectHasInCart = (id) => (state) =>
  state.cart.some(item => item.id === id);

export const { addToCart, increase, decrease, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
