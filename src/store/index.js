import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import bagReducer from './bagSlice';
import wishlistReducer from './wishlistSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['bag', 'wishlist'], // Persist both bag and wishlist
};

// We need to combine reducers if we persist at the root level, 
// or persist individual slices. It's better to combine them.
import { combineReducers } from 'redux';
const rootReducer = combineReducers({
  bag: bagReducer,
  wishlist: wishlistReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
