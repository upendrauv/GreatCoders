import React, { useState } from "react";
import axios from "axios";

const BookCab = () => {
  const [form, setForm] = useState({
    employeeName: "",
    pickup: "",
    dropLocation: "",
    pickupTime: "",
    cabType: "Cab",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleBook = async (e) => 
    {
      e.preventDefault();

  const token = localStorage.getItem("token");
  const hrEmail = localStorage.getItem("email"); // <- YOU NEED THIS STORED DURING LOGIN

  try {
    const response = await axios.post("http://localhost:8080/api/hr/book", {
      ...form,
      hrEmail: hrEmail, // ✅ Make sure this is passed
    }, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    setMessage(response.data);
    setForm({ employeeName: "", pickup: "", dropLocation: "", pickupTime: "", cabType: "Cab" });
  } catch (error) {
    console.error("Booking failed", error);
    setMessage("Something went wrong. Try again.");
  }
};

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Book a Cab for Employee</h2>
      <form onSubmit={handleBook}>
        <input
          type="text"
          name="employeeName"
          placeholder="Employee Name"
          value={form.employeeName}
          onChange={handleChange}
          required
        /><br /><br />
        <input
          type="text"
          name="pickup"
          placeholder="Pickup Location"
          value={form.pickup}
          onChange={handleChange}
          required
        /><br /><br />
        <input
          type="text"
          name="dropLocation"
          placeholder="Drop Location"
          value={form.dropLocation}
          onChange={handleChange}
          required
        /><br /><br />
        <input
          type="time"
          name="pickupTime"
          value={form.pickupTime}
          onChange={handleChange}
          required
        /><br /><br />
        <select name="cabType" value={form.cabType} onChange={handleChange}>
          <option value="Cab">Cab</option>
          <option value="Van">Van</option>
        </select><br /><br />
        <button type="submit">Book Now</button>
      </form>

      {message && (
        <p style={{ marginTop: "15px", color: "green", fontWeight: "bold" }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default BookCab;
