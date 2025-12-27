import React from "react";
import React, { useState } from "react";
import { apiRequest } from "../../services/api";

export default function BookConsult({ onBooked }) {
  const [topic, setTopic] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("user_id"); // stored at login
  const consultantId = 2; // example consultant (can be dynamic later)


function submitBooking() {
    apiRequest(
      "/bookings/",
      "POST",
      {
        topic,
        date,
        description,
        user: userId,
        consultant: consultantId
      },
      localStorage.getItem("token")
    )
    .then(() => alert("Booking created"))
    .catch(err => console.error(err));
  }

  function submit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    apiRequest(
      "/bookings/",
      "POST",
      {
        topic,
        date,
        description,
        user: Number(userId),
        consultant: consultantId,
      },
      token
    )
      .then(() => {
        onBooked(); // notify parent to refresh list / close modal
      })
      .catch(() => {
        setError("Failed to create booking. Please check inputs.");
      })
      .finally(() => setLoading(false));
  }

  return (
    <div>
      <h2>Book Consultation</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form className="mt-3" onSubmit={submit}>
        <div className="mb-3">
          <label>Consultation Topic</label>
          <input
            className="form-control"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Select Date</label>
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Description</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}
