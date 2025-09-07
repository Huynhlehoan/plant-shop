import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {}, // object lưu theo id
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart(state, action) {
      state.items = action.payload.reduce((acc, item) => {
        acc[item.id] = item;
        return acc;
      }, {});
    },
    addToCart(state, action) {
      const item = action.payload;
      if (state.items[item.id]) {
        state.items[item.id].qty += 1;
      } else {
        state.items[item.id] = { ...item, qty: 1 };
      }
    },
    increase(state, action) {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    decrease(state, action) {
      const id = action.payload;
      if (state.items[id] && state.items[id].qty > 1) {
        state.items[id].qty -= 1;
      } else {
        delete state.items[id];
      }
    },
    removeItem(state, action) {
      delete state.items[action.payload];
    },
  },
});

export const { setCart, addToCart, increase, decrease, removeItem } =
  cartSlice.actions;

// ✅ Các selector
export const selectItemsArray = (state) => Object.values(state.cart.items);
export const selectTotalQuantity = (state) =>
  Object.values(state.cart.items).reduce((sum, it) => sum + it.qty, 0);
export const selectTotalCost = (state) =>
  Object.values(state.cart.items).reduce(
    (sum, it) => sum + it.price * it.qty,
    0
  );

// ✅ Selector kiểm tra có trong cart chưa
export const selectHasInCart = (id) => (state) => !!state.cart.items[id];

export default cartSlice.reducer;
