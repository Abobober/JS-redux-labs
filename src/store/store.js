import { combineReducers } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../slices/PostsSlice";
import favoritesReducer from "../slices/FavoriteSlice";
import userReducer from "../slices/UserSlice";
import registrationMiddleware from "../middleware/registrationMiddleware";
import authReducer from "../slices/AuthSlice";
import authMiddleware from "../middleware/authMiddleware";

const rootReducer = combineReducers({
  post: postsReducer,
  favorite: favoritesReducer,
  user: userReducer,
  auth: authReducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      registrationMiddleware,
      authMiddleware,
    ]),
});

export default store;
