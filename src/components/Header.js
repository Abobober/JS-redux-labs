import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { logout } from "../slices/AuthSlice";



function Header() {
  const dispatch = useDispatch();
  const favCount = useSelector((state) => state.favorite?.list?.length || 0);
  const user = useSelector((state) => state.auth.user);
    return (
        <header className="site-header">
      <nav>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About Us</Link>
        <Link to="/contacts" className="nav-link">Contacts</Link>
        <Link to="/music" className="nav-link">Music</Link>
        <Link to="/favorites" className="nav-link">Favorites ({favCount})</Link>
        <Link to="/bookings" className="nav-link">Bookings</Link>
        {!user && (
  <>
    <Link to="/register" className="nav-link">Register</Link>
    <Link to="/login" className="nav-link">Login</Link>
  </>
)}

{user && (
  <>
    <span className="user-greeting">Hi, {user.username}</span>
    <button
      onClick={() => dispatch(logout())}
      className="logout-btn"
    >
      Log out
    </button>
  </>
)}

      </nav>
        </header>
    );
}

export default Header;
