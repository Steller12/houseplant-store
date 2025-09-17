import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {}, // e.g., { 'plantId1': { details: {...}, quantity: 1 }, ... }
  totalItems: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Action to add an item to the cart
    addItem: (state, action) => {
      const plant = action.payload;
      if (!state.items[plant.id]) {
        state.items[plant.id] = { details: plant, quantity: 1 };
        state.totalItems += 1;
      }
    },
    // Action to increase an item's quantity
    increaseQuantity: (state, action) => {
      const { id } = action.payload;
      state.items[id].quantity += 1;
      state.totalItems += 1;
    },
    // Action to decrease an item's quantity
    decreaseQuantity: (state, action) => {
      const { id } = action.payload;
      const item = state.items[id];
      if (item.quantity > 1) {
        item.quantity -= 1;
        state.totalItems -= 1;
      } else {
        // If quantity is 1, decreasing it should remove the item
        state.totalItems -= 1;
        delete state.items[id];
      }
    },
    // Action to remove an item completely
    removeItem: (state, action) => {
      const { id } = action.payload;
      const itemQuantity = state.items[id].quantity;
      state.totalItems -= itemQuantity;
      delete state.items[id];
    },
  },
});

export const { addItem, increaseQuantity, decreaseQuantity, removeItem } = cartSlice.actions;
export default cartSlice.reducer;