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
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>User Registration</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ margin: "10px", padding: "8px" }}
      />
      <br />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ margin: "10px", padding: "8px" }}
      />
      <br />
      <button onClick={handleRegister} style={{ padding: "8px 16px" }}>
        Register
      </button>
    </div>
  );
}

export default RegistrationPage;
