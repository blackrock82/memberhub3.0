import React, { useState } from "react";
import FlowSelector from "./pages/FlowSelector";
import LoginForm from "./pages/auth/LoginForm";
import ConsultDashboard from "./pages/consultations/ConsultDashboard";
import AdminDashboard from "./pages/reports/AdminDashboard";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");

  if (!user) {
    if (page === "login") {
      return <LoginForm onLogin={setUser} />;
    }
    // FlowSelector handles selection of "login-admin", "login-consultant", etc.
    // We map them all to "login" page state for now, but we could differentiate if needed.
    return (
      <FlowSelector
        onSelect={(flow) => {
          if (flow.includes("login")) setPage("login");
          // Future flows (register) can be handled here
        }}
      />
    );
  }

  // authenticated routing based on role
  if (user.role === "admin") {
    return <AdminDashboard onNavigate={setPage} />;
  }

  if (user.role === "consultant") {
    return <ConsultDashboard onNavigate={setPage} />;
  }

  // improved fallback for members or unknown roles
  return (
    <div className="p-4 text-center">
      <h2>Welcome {user.username}</h2>
      <p>You are logged in as a <strong>{user.role}</strong>.</p>
      <p>Member dashboard coming soon.</p>
      <button className="btn btn-secondary mt-3" onClick={() => setUser(null)}>Logout</button>
    </div>
  );
}
