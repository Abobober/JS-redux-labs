import { combineReducers } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../slices/PostsSlice";
import favoritesReducer from "../slices/FavoriteSlice";
import userReducer from "../slices/UserSlice";
import registrationMiddleware from "../middleware/registrationMiddleware";
import authReducer from "../slices/AuthSlice";
import authMiddleware from "../middleware/authMiddleware";
import bookingsReducer from "../slices/BookingSlice";
import musicReducer from "../slices/MusicSlice";

const PERSIST_KEY = "abobober_app_state_v1";

function loadState() {
  try {
    const serialized = localStorage.getItem(PERSIST_KEY);
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch (e) {
    console.warn("Failed to load state:", e);
    return undefined;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(
      PERSIST_KEY,
      JSON.stringify({
        auth: state.auth,
        bookings: state.bookings,
        favorite: state.favorite,
        user: state.user
      })
    );
  } catch (e) {
    console.warn("Failed to save state:", e);
  }
}

const rootReducer = combineReducers({
  post: postsReducer,
  favorite: favoritesReducer,
  user: userReducer,
  auth: authReducer,
  bookings: bookingsReducer,
  music: musicReducer 
});

const preloaded = loadState();

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      registrationMiddleware,
      authMiddleware,
    ]),
    preloadedState: preloaded
});

store.subscribe(() => {
  saveState(store.getState());
});

export default store;
