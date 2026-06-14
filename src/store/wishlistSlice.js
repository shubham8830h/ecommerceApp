import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Array of products that are wishlisted
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const existingIndex = state.items.findIndex(item => item.id === action.payload.id);
      if (existingIndex >= 0) {
        // If it exists, remove it
        state.items.splice(existingIndex, 1);
      } else {
        // If it doesn't exist, add it
        state.items.push(action.payload);
      }
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
  },
});

export const { toggleWishlist, removeFromWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;
