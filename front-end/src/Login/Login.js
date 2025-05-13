import React, { useState, useEffect } from "react";
import styles from "./Login.css";
import { FaUser, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import config_frontend from "../config_frontend";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        if (decodedToken.exp * 1000 > Date.now()) {
          redirectUser(decodedToken);
        }
      } catch (error) {
        console.error("Invalid token:", error);
      }
    }
  }, [navigate]);

  const redirectUser = (decodedToken) => {
    if (decodedToken.username === "admin") {
      navigate("/admin_homepage", { replace: true });
    } else {
      switch (decodedToken.role_id) {
        case 1:
          navigate("/student_homepage", { replace: true });
          break;
        case 2:
          navigate("/instructor_homepage", { replace: true });
          break;
        case 3:
          navigate("/institution_admin_homepage", { replace: true });
          break;
        default:
          setErrorMessage("Unknown role. Access denied.");
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch(`${config_frontend.apiGatewayUrl}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrorMessage(errorData.message || "Login failed. Please try again.");
        return;
      }

      const data = await response.json();
      const token = data.token;

      const decodedToken = jwtDecode(token);
      console.log("Decoded Token:", decodedToken);

      localStorage.setItem("authToken", token);
      localStorage.setItem("userDetails", JSON.stringify(decodedToken));

      setSuccessMessage("Login successful!");
      onLogin(decodedToken); // Pass the decoded token to App.js
      redirectUser(decodedToken); // Redirect immediately after login
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("An error occurred. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="wrapper">
        <form onSubmit={handleSubmit}>
          <h1 style={{ marginLeft: "20px" }}>Login to clearSKY</h1>
          <div className="input-box">
            <input
              type="text"
              placeholder="Username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <FaUser className="icon" />
          </div>
          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <FaLock className="icon" />
          </div>
          <button type="submit">Login</button>
          {successMessage && (
            <div className={styles.success}>{successMessage}</div>
          )}
          {errorMessage && <div className={styles.error}>{errorMessage}</div>}
        </form>
      </div>
    </div>
  );
};

export default Login;
