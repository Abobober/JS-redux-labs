import { login } from "../slices/AuthSlice";

const authMiddleware = (store) => (next) => (action) => {
  if (action.type === login.type) {
    const username = action.payload?.username?.toString().trim?.();

    if (!username) {
      alert("Please provide username or email to login.");
      return;
    }

    const users = store.getState().user?.users || [];
    const found = users.find((u) => u.name === username || u.email === username);

    if (!found) {
      alert("User not found. Please register first.");
      return;
    }

    console.log("User logged in successfully!", action.payload);
    const result = next(action);
    setTimeout(() => {
      window.location.href = "/users";
    }, 500);
    return result;
  }

  return next(action);
};

export default authMiddleware;
