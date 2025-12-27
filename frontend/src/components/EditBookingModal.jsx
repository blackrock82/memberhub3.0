import React from "react";

export default function EditBookingModal({ booking, onClose, onUpdated }) {
  return (
    <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog">
        <div className="modal-content p-4">
          <h4>Edit Booking</h4>

          <p>
            <strong>{booking.topic}</strong>
          </p>

          <button className="btn btn-secondary me-2" onClick={onClose}>
            Cancel
          </button>

          <button
            className="btn btn-primary"
            onClick={() => {
              onUpdated();
              onClose();
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
