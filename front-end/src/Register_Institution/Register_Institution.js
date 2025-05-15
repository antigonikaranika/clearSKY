// RegisterInstitution.js
import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
import config_frontend from "../config_frontend";
import "./Register_Institution.css"; // optional CSS file for styling

const Register_Institution = () => {
  const [formData, setFormData] = useState({
    name: "",
    street_address: "",
    city: "",
    zip_code: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
//   const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${config_frontend.apiGatewayUrl}/institutions/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-OBSERVATORY-AUTH": localStorage.getItem("authToken"),
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed.");
        return;
      }

      setSuccess("Institution registered successfully!");
      setFormData({ name: "", street_address: "", city: "", zip_code: "" });

      // Optional: navigate back or clear form
      // navigate("/admin_homepage");

    } catch (err) {
      console.error("Error registering institution:", err);
      setError("Something went wrong.");
    }
  };

  const isFormIncomplete = () => {
    return !formData.name ||
           !formData.street_address ||
           !formData.city||
           !formData.zip_code;
  };

  return (
    <div className="form-wrapper">
      <h1 className="form-title">Register a New Institution</h1>
      <form onSubmit={handleSubmit} className="form-container">
        <label htmlFor="name" className="form-label">Institution Name</label>
        <input
          type="text"
          name="name"
          placeholder="Institution Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="form-input"
        />
  
        <label htmlFor="street_address" className="form-label">Street Address</label>
        <input
          type="text"
          name="street_address"
          placeholder="Street Address"
          value={formData.street_address}
          onChange={handleChange}
          required
          className="form-input"
        />
  
        <label htmlFor="city" className="form-label">City</label>
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
          className="form-input"
        />
  
        <label htmlFor="zip_code" className="form-label">ZIP Code</label>
        <input
          type="text"
          name="zip_code"
          placeholder="ZIP Code"
          value={formData.zip_code}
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
            Register Institution
        </button>
  
        {success && <div className="form-success-msg">{success}</div>}
        {error && <div className="form-error-msg">{error}</div>}
      </form>
    </div>
  );
  
};

export default Register_Institution;


//arxiko p douleyei
// return (
//   <div className="register-container">
//     <h2>Register a New Institution</h2>
//     <form onSubmit={handleSubmit} className="register-form">
//       <input
//         type="text"
//         name="name"
//         placeholder="Institution Name"
//         value={formData.name}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="text"
//         name="street_address"
//         placeholder="Street Address"
//         value={formData.street_address}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="text"
//         name="city"
//         placeholder="City"
//         value={formData.city}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="text"
//         name="zip_code"
//         placeholder="ZIP Code"
//         value={formData.zip_code}
//         onChange={handleChange}
//         required
//       />
//       <button type="submit">Register Institution</button>
//       {success && <div className="success-msg">{success}</div>}
//       {error && <div className="error-msg">{error}</div>}
//     </form>
//   </div>
// );
// };

// export default Register_Institution;