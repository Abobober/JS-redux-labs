import React from "react";
import { useSelector } from "react-redux";

export default function UsersPage() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      {user ? (
        <>
          <h2>Welcome, {user.username}!</h2>
          <p>Wow, you really logged in, gj :D</p>
        </>
      ) : (
        <p>You are not registered yet D:</p>
      )}
    </div>
  );
}
