import React, { useEffect, useState } from "react";
import config_frontend from "../config_frontend";

const Register_Institution_Admin = () => {
  const [institutions, setInstitutions] = useState([]);
  const [formData, setFormData] = useState({
    full_name: "",
    username: "",
    password: "",
    email: "",
    institution_id: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchInstitutions = async () => {
      try {
        const response = await fetch(
          `${config_frontend.apiGatewayUrl}/institutions/list`,
          {
            headers: {
              "X-OBSERVATORY-AUTH": localStorage.getItem("authToken"),
            },
          }
        );
        if (!response.ok) throw new Error("Failed to fetch institutions");
        const data = await response.json();
        setInstitutions(data['rows']);
      } catch (err) {
        console.error(err);
        setError("Unable to load institutions.");
      }
    };

    fetchInstitutions();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      ...formData,
      role_id: 3, // Institution Admin
    };

    try {
      const response = await fetch(
        `${config_frontend.apiGatewayUrl}/users/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-OBSERVATORY-AUTH": localStorage.getItem("authToken"),
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed.");
        return;
      }

      setSuccess("Institution admin registered successfully!");
      setFormData({
        full_name: "",
        username: "",
        password: "",
        email: "",
        institution_id: "",
      });
    } catch (err) {
      console.error("Error registering admin:", err);
      setError("Something went wrong.");
    }
  };

  const isFormIncomplete = () => {
    return (
      !formData.full_name ||
      !formData.username ||
      !formData.password ||
      !formData.email ||
      !formData.institution_id
    );
  };

  return (
    <div className="form-wrapper">
      <h1 className="form-title">Register Admin for Institution</h1>
      <form onSubmit={handleSubmit} className="form-container">
        <label className="form-label">Full Name</label>
        <input
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">Username</label>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
          className="form-input"
        />

        <label className="form-label">Password</label>
        <input
          type="password"
          name="password"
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

        <label className="form-label">Select Institution</label>
        <select
          name="institution_id"
          value={formData.institution_id}
          onChange={handleChange}
          required
          className="form-input"
        >
          <option value="">-- Select an Institution --</option>
          {institutions.map((inst) => (
            <option key={inst.id} value={inst.id}>
              {inst.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="form-button"
          disabled={isFormIncomplete()}
          title={
            isFormIncomplete()
              ? "Please fill in all fields to enable submission"
              : ""
          }
        >
          Register Admin
        </button>

        {success && <div className="form-success-msg">{success}</div>}
        {error && <div className="form-error-msg">{error}</div>}
      </form>
    </div>
  );
};

export default Register_Institution_Admin;
