import { combineReducers } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../slices/PostsSlice";
import favoritesReducer from "../slices/FavoriteSlice";
import userReducer from "../slices/UserSlice";
import registrationMiddleware from "../middleware/registrationMiddleware";

const rootReducer = combineReducers({
  post: postsReducer,
  favorite: favoritesReducer,
  user: userReducer
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(registrationMiddleware),
});

export default store;
