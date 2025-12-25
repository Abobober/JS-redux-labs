import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateBooking } from "../slices/BookingSlice";
import "../styles/EditBookingPage.css";

export default function EditBookingPage() {
  const { id } = useParams();
  const booking = useSelector(s => s.bookings.list.find(b => b.id === id));
  const dispatch = useDispatch();
  const nav = useNavigate();

  const [form, setForm] = useState({ ...booking });
  const [error, setError] = useState("");

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.email) {
      setError("Пожалуйста, заполните имя, телефон и email.");
      return;
    }

    dispatch(updateBooking(form));
    nav("/bookings");
  };

  return (
    <div className="edit-booking-container">
      <h2>Edit Booking</h2>

      {error && <p className="edit-booking-error">{error}</p>}

      <form className="edit-booking-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" name="name" value={form.name} onChange={handleChange} />
        </label>

        <label>
          Phone
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
        </label>

        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} />
        </label>

        <label>
          Quantity
          <input type="number" name="quantity" value={form.quantity} onChange={handleChange} />
        </label>

        <div className="edit-booking-buttons">
          <button className="save-btn">Save</button>
          <button type="button" onClick={() => nav("/bookings")} className="cancel-btn">Cancel</button>
        </div>
      </form>
    </div>
  );
}
