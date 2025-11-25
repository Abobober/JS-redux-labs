import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const favCount = useSelector((state) => state.favorite?.list?.length || 0);
  const user = useSelector((state) => state.auth.user);
    return (
        <header style={{ padding: "15px", background: "#333", color: "#fff" }}>
      <nav>
        <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
        <Link to="/artists" style={{ margin: "10px", color: "white" }}>Artists</Link>
        <Link to="/contacts" style={{ margin: "10px", color: "white" }}>Contacts</Link>
        <Link to="/music" style={{ margin: "10px", color: "white" }}>Music</Link>
        <Link to="/favorites">Favorites ({favCount})</Link>
        <Link to="/bookings" style={{ margin: "10px", color: 'white' }}>Bookings</Link>
        <Link to="/register" style={{ margin: "10px", color: "white" }}>Register</Link>
        <Link to="/login" style={{ margin: "10px", color: "white" }}>Login</Link>
        {user && <span style={{ marginLeft: 12, fontStyle: "italic" }}>Hi, {user.username}</span>}
      </nav>
        </header>
    );
}

export default Header;
