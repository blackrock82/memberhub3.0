import React from "react";

const menuConfig = {
  admin: [
    { label: "Dashboard", key: "admin-dashboard", icon: "bi-speedometer2" },
    { label: "Manage Members", key: "manage-members", icon: "bi-people" },
    { label: "Manage Bookings", key: "manage-bookings", icon: "bi-calendar-check" },
    { label: "Messaging", key: "messaging", icon: "bi-chat-dots", danger: true },
    { label: "Documents", key: "documents", icon: "bi-folder2-open" },
    { label: "Generate Reports", key: "reports", icon: "bi-receipt" },
    { label: "Settings", key: "settings", icon: "bi-gear", danger: true },
  ],
  consultant: [
    { label: "Dashboard", key: "consultant-dashboard", icon: "bi-speedometer2" },
    { label: "Manage Members", key: "manage-members", icon: "bi-person-gear" },
    { label: "Manage Bookings", key: "manage-bookings", icon: "bi-calendar-week" },
    { label: "Messaging", key: "messages", icon: "bi-chat-left-quote", danger: true },
    { label: "Manage Invoices", key: "invoices", icon: "bi-wallet2" },
    { label: "Settings", key: "settings", icon: "bi-gear", danger: true },
  ],
  member: [
    { label: "Member Dashboard", key: "member-dashboard", icon: "bi-grid-1x2" },
    { label: "Book Consultation", key: "bookings", icon: "bi-calendar-plus" },
  ],
};

export default function SidebarNav({ onNavigate, role }) {
  const menu = {
    admin: [
      { label: "Dashboard", key: "dashboard" },
      { label: "Manage Members", key: "manage-members" },
      { label: "Settings", key: "settings" }
    ],
    consultant: [
      { label: "Dashboard", key: "dashboard" },
      { label: "Bookings", key: "bookings" }
    ]
  };

  return (
    <div className="list-group">
      {menu[role]?.map(item => (
        <button
          key={item.key}
          className="list-group-item"
          onClick={() => onNavigate(item.key)}
        >
          {item.label}
        </button>
      ))}

      <button
        className="list-group-item text-danger"
        onClick={() => onNavigate("logout")}
      >
        Logout
      </button>
    </div>
  );
}
