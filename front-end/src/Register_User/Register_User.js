import React, { useState, useEffect } from "react";
import config_frontend from "../config_frontend";
import { jwtDecode } from "jwt-decode";


const Register_User = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    username: "",
    password: "",
    email: "",
    role_id: "",
    reg_id: "",
    institution_id: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    // Decode token to get institution_id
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${config_frontend.apiGatewayUrl}/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OBSERVATORY-AUTH": localStorage.getItem("authToken"),
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed.");
        return;
      }

      setSuccess("User registered successfully!");
      setFormData({
        full_name: "",
        username: "",
        password: "",
        email: "",
        role_id: "",
        reg_id: "",
        institution_id: formData.institution_id, // keep institution_id fixed
      });
    } catch (err) {
      console.error("Error registering user:", err);
      setError("Something went wrong.");
    }
  };

  const isFormIncomplete = () => {
    const { full_name, username, password, email, role_id, reg_id } = formData;
  
    if (!full_name || !username || !password || !email || !role_id) return true;
  
    // Only require reg_id for Students (role_id = 1)
    if (role_id === "1" && !reg_id) return true;
  
    return false;
  };

  const isInstructor = formData.role_id === "2";

  return (
    <div className="form-wrapper">
      <h1 className="form-title">Register a New User</h1>
      <form onSubmit={handleSubmit} className="form-container">
        <label className="form-label">Full Name</label>
        <input
          name="full_name"
          type="text"
          value={formData.full_name}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">Username</label>
        <input
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">Password</label>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">Email</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">Role</label>
        <select
        name="role_id"
        value={formData.role_id}
        onChange={handleChange}
        required
        className="form-input"
        >
        <option value="">-- Select Role --</option>
        <option value="1">Student</option>
        <option value="2">Instructor</option>
        </select>


        <label className="form-label">Registration ID</label>
        <input
        name="reg_id"
        type="text"
        value={formData.reg_id}
        onChange={handleChange}
        disabled={formData.role_id === "2"}
        required={formData.role_id === "1"}
        className={`form-input ${formData.role_id === "2" ? "bg-gray-300 text-gray-600 border-gray-400 cursor-not-allowed" : ""}`}
        />




        <button
          type="submit"
          className="form-button"
          disabled={isFormIncomplete()}
          title={isFormIncomplete() ? "Please fill in all fields to submit" : ""}
        >
          Register User
        </button>

        {success && <div className="form-success-msg">{success}</div>}
        {error && <div className="form-error-msg">{error}</div>}
      </form>
    </div>
  );
};

export default Register_User;
