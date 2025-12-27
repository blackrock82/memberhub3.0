import React, { useState, useEffect } from "react";

export default function UserModal({ user, mode, onClose, onSubmit }) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("member");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (mode === "edit" && user) {
            setUsername(user.username);
            setEmail(user.email);
            setRole(user.role || "member");
            setPassword(""); // Don't pre-fill password
        } else {
            setUsername("");
            setEmail("");
            setRole("member");
            setPassword("");
        }
    }, [mode, user]);

    const submit = (e) => {
        e.preventDefault();
        onSubmit({ username, email, role, password });
    };

    return (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
                <div className="modal-content p-3">
                    <button className="btn-close mb-3 ms-auto" onClick={onClose}></button>
                    <h4>{mode === "edit" ? "Edit User" : "Create New User"}</h4>

                    <form onSubmit={submit}>
                        <div className="mb-3">
                            <label>Username</label>
                            <input
                                className="form-control"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Email</label>
                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label>Role</label>
                            <select
                                className="form-select"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="member">Member</option>
                                <option value="consultant">Consultant</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        {mode === "create" && (
                            <div className="mb-3">
                                <label>Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        )}

                        <button className="btn btn-primary w-100">
                            {mode === "edit" ? "Update User" : "Create User"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
