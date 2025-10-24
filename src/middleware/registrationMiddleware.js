const registrationMiddleware = (store) => (next) => (action) => {
  if (action.type === "user/register") {
    const existingUser = store
      .getState()
      .user.users.find((u) => u.email === action.payload.email);

    if (existingUser) {
      alert("Such user already exists!");
      return;
    } else {
      alert("Registration Successful!");
    }
  }

  return next(action);
};

export default registrationMiddleware;
