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
    <div className="card">
      <div>
        <div className="info-title">{booking.name} — {booking.eventType}</div>
        <div>Order date: {new Date(booking.date).toLocaleString()}</div>
        <div>Quantity: {booking.guests} | Catalog No: {booking.table || "—"}</div>
        <div>Phone: {booking.phone || "—"} | Email: {booking.email || "—"}</div>
        <div className="muted-small">Added: {new Date(booking.createdAt).toLocaleString()}</div>
      </div>

      <div className="actions">
        <Link to={`/edit/${booking.id}`} className="btn-link">Edit</Link>
        <button onClick={onDelete} className="btn-small">Delete</button>
      </div>
    </div>
  );
}
