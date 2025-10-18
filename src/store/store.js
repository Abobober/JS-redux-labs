import { combineReducers } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../slices/PostsSlice";
import favoritesReducer from "../slices/FavoriteSlice";
import userReducer from "../slices/UserSlice";

const rootReducer = combineReducers({
  post: postsReducer,
  favorite: favoritesReducer,
  user: userReducer
});

const store = configureStore({
  reducer: rootReducer
});

export default store;
