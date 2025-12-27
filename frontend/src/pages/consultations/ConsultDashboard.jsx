import React, { useEffect, useState } from "react";
import { apiRequest, formatError } from "../../services/api";
import DashboardLayout from "../../layouts/DashboardLayout";
import DeleteBookingButton from "../../components/DeleteBookingButton";
import ConsultationModal from "./ConsultationModal";

export default function ConsultDashboard({ onNavigate }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const data = await apiRequest("/bookings/");
      console.log("Loaded bookings:", data); // Debugging topic issue
      setBookings(data);
    } catch (err) {
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (modalData) => {
    try {
      const userId = localStorage.getItem("user_id") || 1;

      const payload = {
        topic: modalData.topic,
        date: modalData.date,
        description: modalData.name || "No description",
        user: Number(userId),
        consultant: 2
      };

      await apiRequest("/bookings/", "POST", payload);
      loadBookings();
      setShowModal(false);
      setEditingBooking(null);
    } catch (err) {
      console.error(err);
      alert(`Failed to create booking:\n${formatError(err)}`);
    }
  };

  const handleUpdate = async (modalData) => {
    try {
      if (!editingBooking) return;
      const userId = localStorage.getItem("user_id") || 1;

      const payload = {
        topic: modalData.topic,
        date: modalData.date,
        description: modalData.name || editingBooking.description || "No description",
        user: Number(userId),
        consultant: 2
      };

      await apiRequest(`/bookings/${editingBooking.id}/`, "PUT", payload);
      loadBookings();
      setShowModal(false);
      setEditingBooking(null);
    } catch (err) {
      console.error(err);
      alert(`Failed to update booking:\n${formatError(err)}`);
    }
  };

  const openEditModal = (booking) => {
    setEditingBooking(booking);
    setShowModal(true);
  };

  const upcomingCount = bookings.filter(b => new Date(b.date) > new Date()).length;
  const totalCount = bookings.length;

  return (
    <DashboardLayout onNavigate={onNavigate} role="consultant">
      <h2>Consultant Dashboard</h2>
      <p>Manage your upcoming consultations and bookings.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Metric Cards */}
      <div className="row mb-4">
        <div className="col-12 col-md-6 mb-3">
          <div className="card h-100 shadow-sm border-primary border-start border-4">
            <div className="card-body">
              <h6 className="text-muted small">Total Bookings</h6>
              <h3>{loading ? "-" : totalCount}</h3>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-6 mb-3">
          <div className="card h-100 shadow-sm border-success border-start border-4">
            <div className="card-body">
              <h6 className="text-muted small">Upcoming Consultations</h6>
              <h3>{loading ? "-" : upcomingCount}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mb-4">
        <button className="btn btn-primary" onClick={() => { setEditingBooking(null); setShowModal(true); }}>
          <i className="bi bi-plus-lg me-2"></i>New Consultation
        </button>
      </div>

      {/* Bookings Table */}
      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <h6 className="mb-0">Your Bookings</h6>
        </div>
        <div className="card-body p-0">
          {loading && <div className="p-4 text-center">Loading bookings...</div>}

          {!loading && bookings.length === 0 && (
            <div className="p-4 text-center text-muted">No bookings found.</div>
          )}

          {!loading && bookings.length > 0 && (
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Topic</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="fw-medium">{booking.topic || booking.title}</td>
                      <td>{booking.date || "TBD"}</td>
                      <td>
                        <span className="badge bg-info text-dark">Scheduled</span>
                      </td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => openEditModal(booking)}
                        >
                          Edit
                        </button>
                        <DeleteBookingButton
                          bookingId={booking.id}
                          onDeleted={() => {
                            loadBookings();
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <ConsultationModal
          mode={editingBooking ? "edit" : "book"}
          consult={editingBooking}
          onClose={() => { setShowModal(false); setEditingBooking(null); }}
          onSubmit={editingBooking ? handleUpdate : handleCreate}
        />
      )}
    </DashboardLayout>
  );
}
