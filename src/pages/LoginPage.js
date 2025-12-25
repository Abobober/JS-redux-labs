import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../slices/AuthSlice";
import { useNavigate } from "react-router-dom";


export default function LoginPage() {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  const nav = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      dispatch(login({ username }));  
    }
  };

  return (
    <div className="centered-top">
      <h2>Please log into your account</h2>
      <form onSubmit={handleLogin}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter name"
          className="input-inline"
        />
        <button type="submit" className="btn">
          Login
        </button>
      </form>
    </div>
  );
}
