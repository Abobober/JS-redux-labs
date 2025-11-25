import React, { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import BookingForm from "../components/BookingForm";
import BookingCard from "../components/BookingCard";
import { setBookings } from "../slices/BookingSlice";

export default function BookingsPage() {
  const bookings = useSelector((state) => state.bookings?.list || []);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const dispatch = useDispatch();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = bookings.slice();

    if (q) {
      list = list.filter((b) => b.name.toLowerCase().includes(q));
    }

    if (sortBy === "date") {
      list.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "guests") {
      list.sort((a, b) => a.guests - b.guests);
    } else if (sortBy === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [bookings, query, sortBy]);

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1>Order music here</h1>

      <BookingForm />

      <div style={{ marginTop: 20, display: "flex", gap: 12, alignItems: "center" }}>
        <input
          placeholder="Search by customer name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "8px", flex: 1 }}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: 8 }}>
          <option value="date">Sort by: order date</option>
          <option value="guests">Sort by: quantity</option>
          <option value="name">Sort by: name</option>
        </select>
        <button
          onClick={() => {
            if (window.confirm("Clear all orders?")) {
              dispatch(setBookings([]));
            }
          }}
          style={{ padding: "8px 12px" }}
        >
          Clear all
        </button>
      </div>

      <div style={{ marginTop: 20 }}>
        {filtered.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          filtered.map((b) => <BookingCard key={b.id} booking={b} />)
        )}
      </div>
    </div>
  );
}
