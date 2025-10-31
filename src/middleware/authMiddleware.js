import { login } from "../slices/AuthSlice";

const authMiddleware = (store) => (next) => (action) => {
  if (action.type === login.type) {
    console.log("User logged in successfully!", action.payload);
    setTimeout(() => {
      window.location.href = "/users";
    }, 500);
  }

  return next(action);
};

export default authMiddleware;
