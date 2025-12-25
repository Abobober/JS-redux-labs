import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { register } from "../slices/UserSlice";

function RegistrationPage() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleRegister = () => {
    dispatch(register({ email, name }));
  };

  return (
    <div className="centered-form">
      <h2>User Registration</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input-inline"
      />
      <br />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input-inline"
      />
      <br />
      <button onClick={handleRegister} className="btn">
        Register
      </button>
    </div>
  );
}

export default RegistrationPage;
