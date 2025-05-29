import React, { useState, useEffect } from "react";
import config_frontend from "../config_frontend";
import { jwtDecode } from "jwt-decode";

const Change_Password = () => {
  const [formData, setFormData] = useState({
    username: "",
    new_password: "",
    reg_id: "",
    institution_id: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.institution_id) {
          setFormData((prev) => ({
            ...prev,
            institution_id: decoded.institution_id.toString(),
          }));
        }
      } catch (e) {
        console.error("Invalid token", e);
      }
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isFormIncomplete = () => {
    return !formData.username || !formData.new_password || !formData.reg_id;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${config_frontend.apiGatewayUrl}/users/change/password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OBSERVATORY-AUTH": localStorage.getItem("authToken"),
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Password change failed.");
        return;
      }

      setSuccess("Password changed successfully!");
      setFormData({
        username: "",
        new_password: "",
        reg_id: "",
        institution_id: formData.institution_id,
      });
    } catch (err) {
      console.error("Error changing password:", err);
      setError("Something went wrong.");
    }
  };

  return (
    <div className="form-wrapper">
      <h1 className="form-title">Change User Password</h1>
      <form onSubmit={handleSubmit} className="form-container">
        <label className="form-label">Username</label>
        <input
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">New Password</label>
        <input
          name="new_password"
          type="password"
          value={formData.new_password}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">Registration ID</label>
        <input
          name="reg_id"
          type="text"
          value={formData.reg_id}
          onChange={handleChange}
          required
          className="form-input"
        />

        <button
          type="submit"
          className="form-button"
          disabled={isFormIncomplete()}
          title={isFormIncomplete() ? "Please fill in all fields to submit" : ""}
        >
          Change Password
        </button>

        {success && <div className="form-success-msg">{success}</div>}
        {error && <div className="form-error-msg">{error}</div>}
      </form>
    </div>
  );
};

export default Change_Password;
