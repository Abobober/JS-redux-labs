import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addBookingAsync } from "../slices/BookingSlice";

export default function BookingForm() {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [table, setTable] = useState("");
  const [eventType, setEventType] = useState("vinyl");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name cannot be empty";
    if (!date) e.date = "Order date must be selected";
    if (!guests || Number(guests) < 1) e.guests = "Quantity must be ≥ 1";
    if (phone && !/^[+\d\s\-()]{5,}$/.test(phone)) e.phone = "Invalid phone format";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eObj = validate();
    setErrors(eObj);
    if (Object.keys(eObj).length) return;

    const booking = {
      name: name.trim(),
      guests: Number(guests),
      date,
      phone,
      email,
      table,
      eventType,
      createdAt: new Date().toISOString()
    };

    dispatch(addBookingAsync(booking));

    setName("");
    setGuests(1);
    setDate("");
    setPhone("");
    setEmail("");
    setTable("");
    setEventType("vinyl");
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form">
      <h3>Add order</h3>

      <div className="grid-2">
        <div>
          <label>Customer name*</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="full-input" />
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>

        <div>
          <label>Order date*</label>
          <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} className="full-input" />
          {errors.date && <div style={{ color: "red" }}>{errors.date}</div>}
        </div>

        <div>
          <label>Quantity*</label>
          <input type="number" min="1" value={guests} onChange={(e) => setGuests(e.target.value)} className="full-input" />
          {errors.guests && <div style={{ color: "red" }}>{errors.guests}</div>}
        </div>

        <div>
          <label>Catalog number</label>
          <input value={table} onChange={(e) => setTable(e.target.value)} className="full-input" />
        </div>

        <div>
          <label>Phone</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="full-input" />
          {errors.phone && <div style={{ color: "red" }}>{errors.phone}</div>}
        </div>

        <div>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="full-input" />
          {errors.email && <div style={{ color: "red" }}>{errors.email}</div>}
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <label>Record type</label>
          <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="full-input">
            <option value="vinyl">Vinyl</option>
            <option value="limited">Limited edition</option>
            <option value="collector">Collector’s item</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn">Add</button>
      </div>
    </form>
  );
}
