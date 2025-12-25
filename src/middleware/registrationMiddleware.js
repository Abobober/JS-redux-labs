const registrationMiddleware = (store) => (next) => (action) => {
  if (action.type === "user/register") {
    const { email, name } = action.payload || {};

    if (!name || !name.toString().trim()) {
      alert("Name is required for registration.");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("A valid email is required for registration.");
      return;
    }

    const existingUser = store
      .getState()
      .user.users.find((u) => u.email === email);

    if (existingUser) {
      alert("Such user already exists!");
      return;
    }

    const result = next(action);
    alert("Registration Successful!");
    return result;
  }

  return next(action);
};

export default registrationMiddleware;
