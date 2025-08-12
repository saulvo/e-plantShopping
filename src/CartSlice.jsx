import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  numOfItems: 0,
};

export const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;
      const existingItem = state.items.find((item) => item.name === name);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ name, image, cost, quantity: 1 });
      }

      state.numOfItems += 1;
    },

    removeItem: (state, action) => {
      const { name, quantity } = action.payload;
      state.items = state.items.filter((item) => item.name !== name);
      state.numOfItems -= quantity;

      if (state.numOfItems < 0) {
        state.numOfItems = 0;
      }
    },

    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const existingItem = state.items.find((item) => item.name === name);

      if (existingItem) {
        const diff = quantity - existingItem.quantity;
        state.numOfItems += diff;
        existingItem.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
