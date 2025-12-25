import React, { useState } from "react";

export default function ContactsPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if(!form.name.trim() || !form.email.trim()){
      alert("Fill in your name and email");
      return;
    }
    alert("We will contact you sometime maybe (likely not)!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="page-padding">
      <h1>Contacts</h1>
      <p>Contact us via email or through the form below.</p>
      
      <form onSubmit={handleSubmit} className="form-max">
        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} className="full-input" />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="full-input" />
        <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} className="full-input" />
        <button type="submit" className="btn">Send</button>
      </form>
    </div>
  );
}
