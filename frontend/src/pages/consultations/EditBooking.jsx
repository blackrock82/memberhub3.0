import React from "react";
import React, { useState } from "react";
import { apiRequest } from "../../services/api";

export default function EditBooking({ booking, onUpdated, onCancel }) {
  const [topic, setTopic] = useState(booking.topic);
  const [date, setDate] = useState(booking.date);
  const [description, setDescription] = useState(booking.description);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  function submit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    apiRequest(
      `/bookings/${booking.id}/`,
      "PUT",
      {
        topic,
        date,
        description,
        consultant: booking.consultant,
        user: booking.user,
      },
      token
    )
      .then(() => onUpdated())
      .catch(() => setError("Failed to update booking"))
      .finally(() => setLoading(false));
  }

  return (
    <div>
      <h4>Edit Booking</h4>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={submit}>
        <input
          className="form-control mb-2"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />

        <input
          type="date"
          className="form-control mb-2"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <textarea
          className="form-control mb-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <div className="d-flex gap-2">
          <button className="btn btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
