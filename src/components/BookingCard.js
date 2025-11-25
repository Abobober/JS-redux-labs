import React from "react";
import { useDispatch } from "react-redux";
import { removeBooking } from "../slices/BookingSlice";
import { Link } from "react-router-dom";

export default function BookingCard({ booking }) {
  const dispatch = useDispatch();

  const onDelete = () => {
    if (window.confirm("Delete this order?")) {
      dispatch(removeBooking(booking.id));
    }
  };

  return (
    <div style={{
      border: "1px solid #ddd",
      padding: 12,
      borderRadius: 8,
      marginBottom: 10,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <div>
        <div style={{ fontWeight: 600 }}>{booking.name} — {booking.eventType}</div>
        <div>Order date: {new Date(booking.date).toLocaleString()}</div>
        <div>Quantity: {booking.guests} | Catalog No: {booking.table || "—"}</div>
        <div>Phone: {booking.phone || "—"} | Email: {booking.email || "—"}</div>
        <div style={{ color: "#666", fontSize: 12 }}>Added: {new Date(booking.createdAt).toLocaleString()}</div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <Link to={`/bookings`} style={{ padding: "6px 10px", textDecoration: "none", border: "1px solid #ccc", borderRadius: 6 }}>Details</Link>
        <button onClick={onDelete} style={{ padding: "6px 10px", borderRadius: 6, cursor: "pointer" }}>
          Delete
        </button>
      </div>
    </div>
  );
}
