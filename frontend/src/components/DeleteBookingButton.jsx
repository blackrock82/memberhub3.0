import React from "react";
import { apiRequest } from "../services/api";

export default function DeleteBookingButton({ bookingId, onDeleted }) {
  async function handleDelete() {
    if (!window.confirm("Delete this booking?")) return;

    try {
      await apiRequest(`/bookings/${bookingId}/`, "DELETE");
      onDeleted();
    } catch {
      alert("Failed to delete booking");
    }
  }

  return (
    <button className="btn btn-sm btn-danger" onClick={handleDelete}>
      Delete
    </button>
  );
}
