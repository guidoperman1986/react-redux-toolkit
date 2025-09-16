import { createSlice } from "@reduxjs/toolkit";

export const initialState = { showCart: false, notification: null };

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleCart(state) {
      state.showCart = !state.showCart;
    },
    showNotification(state, action) {
      state.notification = {
        status: action.payload.status,
        title: action.payload.title,
        message: action.payload.message,
      };
    },
    clearNotification(state) {
      state.notification = null;
    }
  },
});

export const uiActions = uiSlice.actions;
