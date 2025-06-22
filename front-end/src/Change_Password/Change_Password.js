import React, { useState, useEffect } from "react";
import config_frontend from "../config_frontend";
import { jwtDecode } from "jwt-decode";


const Change_Password = () => {
  const [formData, setFormData] = useState({
    username: "",
    new_password: "",
    reg_id: "",
    institution_id: "",
    type: "", // "student" or "instructor"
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
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      // Clear reg_id if switching to instructor
      if (name === "type" && value === "instructor") {
        updated.reg_id = "";
      }

      return updated;
    });
  };

  const isInstructor = formData.type === "instructor";

  const isFormIncomplete = () => {
    const { username, new_password, reg_id, type } = formData;

    if (!username || !new_password || !type) return true;

    if (type === "student" && !reg_id) return true;

    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Prepare data to send
    const payload = {
      username: formData.username,
      new_password: formData.new_password,
      institution_id: formData.institution_id,
    };

    if (formData.type === "student") {
      payload.reg_id = formData.reg_id;
    }

    try {
      const response = await fetch(`${config_frontend.apiGatewayUrl}/users/change/password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OBSERVATORY-AUTH": localStorage.getItem("authToken"),
        },
        body: JSON.stringify(payload),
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
        type: "",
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

        <label className="form-label">User Type</label>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
          className="form-input"
        >
          <option value="">-- Select Type --</option>
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
        </select>

        <label className="form-label">Registration ID</label>
        <input
          name="reg_id"
          type="text"
          value={formData.reg_id}
          onChange={handleChange}
          disabled={isInstructor}
          required={formData.type === "student"}
          className={`form-input ${isInstructor ? "bg-gray-300 text-gray-600 border-gray-400 cursor-not-allowed" : ""}`}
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