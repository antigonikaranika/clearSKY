// LogoutButton.js
import React from "react";
import { useNavigate } from "react-router-dom";
import config_frontend from "../config_frontend";
import "./Logout.css"

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      alert("You are not logged in.");
      navigate("/login", { replace: true });
      return;
    }

    try {
      const response = await fetch(`${config_frontend.apiGatewayUrl}/users/logout`, {
        method: "POST",
        headers: {
          "X-OBSERVATORY-AUTH": token,
        },
      });

      // Clear client-side token regardless of backend response
      localStorage.removeItem("authToken");
      localStorage.removeItem("userDetails");

      if (!response.ok) {
        console.warn("Logout request failed:", await response.text());
        alert("Server logout failed. You were logged out locally.");
      }

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      alert("Network error during logout. You were logged out locally.");
      navigate("/login", { replace: true });
    }
  };

  return (
    <button id="logout-button" onClick={handleLogout}>
      Logout
    </button>
  );
};

export default Logout;

