import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalQuantity: 0,
    changed: false
  },
  reducers: {
    addItem(state, action) {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.id === newItem.id);

      if (!existingItem) {
        state.items.push({
          id: newItem.id,
          name: newItem.title,
          price: newItem.price,
          totalPrice: newItem.price,
          quantity: 1,
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice = existingItem.totalPrice + newItem.price;
      }

      state.totalQuantity = state.totalQuantity + 1;
      state.changed = true;
    },
    removeItem(state, action) {
      const item = action.payload;
      const existingItem = state.items.find((currentItem) => currentItem.id === item.id);

      if (existingItem.quantity > 1) {
        existingItem.quantity--;
        existingItem.totalPrice = existingItem.totalPrice - item.price;
      } else {
        state.items = state.items.filter((currentItem) => currentItem.id !== item.id);
      }

      state.totalQuantity--;
      state.changed = true;
    },
    replaceCart(state, action) {
      state.items = action.payload.items;
      state.totalQuantity = action.payload.totalQuantity;
    }
  }
});

export const cartActions = cartSlice.actions;
