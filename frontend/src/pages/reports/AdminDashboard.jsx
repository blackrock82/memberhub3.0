import React, { useState, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import ReportFiltersModal from "../../components/ReportFiltersModal";
import DownloadModal from "./DownloadModal";
import UserModal from "./UserModal";
import { apiRequest, formatError } from "../../services/api";

export default function AdminDashboard({ onNavigate }) {
  const [modal, setModal] = useState(null); // 'filters', 'download', 'user'

  // User Management State
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [editingUser, setEditingUser] = useState(null); // User object if editing
  const [userMode, setUserMode] = useState("create"); // "create" or "edit"

  // Report Data (mock/existing)
  const [data] = useState([
    { id: 1, metric: "New Members", value: 24 },
    { id: 2, metric: "Consultations", value: 12 },
    { id: 3, metric: "Revenue", value: "$1,200" }
  ]);
  const mockReports = [
    { id: 1, name: "Monthly Consultations Summary", date: "2025-01-01" },
    { id: 2, name: "User Registration Report", date: "2025-01-05" },
    { id: 3, name: "Feedback & Ratings Summary", date: "2025-01-10" }
  ];

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await apiRequest("/users/");
      setUsers(res);
    } catch (err) {
      console.error("Failed to load users", err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleCreateUser = async (userData) => {
    try {
      await apiRequest("/users/", "POST", userData);
      loadUsers();
      closeUserModal();
    } catch (err) {
      console.error(err);
      alert(`Failed to create user:\n${formatError(err)}`);
    }
  };

  const handleUpdateUser = async (userData) => {
    if (!editingUser) return;
    try {
      // Remove password if it's empty so we don't overwrite it or trigger validation errors
      const payload = { ...userData };
      if (!payload.password) {
        delete payload.password;
      }

      // Use PATCH for partial updates
      await apiRequest(`/users/${editingUser.id}/`, "PATCH", payload);
      loadUsers();
      closeUserModal();
    } catch (err) {
      console.error(err);
      alert(`Failed to update user:\n${formatError(err)}`);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await apiRequest(`/users/${userId}/`, "DELETE");
      loadUsers();
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  const openUserModal = (mode, user = null) => {
    setUserMode(mode);
    setEditingUser(user);
    setModal("user");
  };

  const closeUserModal = () => {
    setModal(null);
    setEditingUser(null);
  };

  return (
    <DashboardLayout onNavigate={onNavigate} role="admin">
      <h2>Admin Dashboard</h2>
      <p>Welcome, Administrator! Manage users and view reports.</p>

      {/* Cards */}
      <div className="row mb-4">
        {data.map((d) => (
          <div className="col-12 col-md-4 mb-3" key={d.id}>
            <div className="card h-100 shadow-sm border-start border-4 border-info">
              <div className="card-body">
                <h6 className="text-muted small">{d.metric}</h6>
                <h3>{d.value}</h3>
              </div>
            </div>
          </div>
        ))}
        {/* Dynamic User Count Card */}
        <div className="col-12 col-md-4 mb-3">
          <div className="card h-100 shadow-sm border-start border-4 border-primary">
            <div className="card-body">
              <h6 className="text-muted small">Total Users</h6>
              <h3>{loadingUsers ? "-" : users.length}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* User Management Section */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-white d-flex justify-content-between align-items-center">
          <h6 className="mb-0">User Management</h6>
          <button className="btn btn-primary btn-sm" onClick={() => openUserModal("create")}>
            <i className="bi bi-plus-lg me-1"></i> New User
          </button>
        </div>
        <div className="card-body p-0">
          {loadingUsers && <div className="p-4 text-center">Loading users...</div>}

          {!loadingUsers && (
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td className="fw-medium">{u.username}</td>
                      <td>{u.email}</td>
                      <td><span className="badge bg-secondary">{u.role || "member"}</span></td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => openUserModal("edit", u)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteUser(u.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr><td colSpan="4" className="text-center text-muted p-3">No users found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Reports Section (Existing) */}
      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <h6 className="mb-0">Reports</h6>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <button
              className="btn btn-outline-secondary me-2"
              onClick={() => setModal("filters")}
            >
              Filter Reports
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setModal("download")}
            >
              Download Report
            </button>
          </div>
          <div className="list-group">
            {mockReports.map((r) => (
              <div key={r.id} className="list-group-item">
                <strong>{r.name}</strong>
                <div className="text-muted small">Generated: {r.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      {modal === "filters" && (
        <ReportFiltersModal onClose={() => setModal(null)} />
      )}
      {modal === "download" && (
        <DownloadModal onClose={() => setModal(null)} />
      )}
      {modal === "user" && (
        <UserModal
          mode={userMode}
          user={editingUser}
          onClose={closeUserModal}
          onSubmit={userMode === "create" ? handleCreateUser : handleUpdateUser}
        />
      )}
    </DashboardLayout>
  );
}
