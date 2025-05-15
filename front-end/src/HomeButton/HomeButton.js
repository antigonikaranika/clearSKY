import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomeButton.css";

const HomeButton = ({ isAuthenticated, userDetails }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (userDetails?.username === "admin") {
      navigate("/admin_homepage");
    } else if (userDetails?.role_id === 1) {
      navigate("/student_homepage");
    } else {
      navigate("/"); // default fallback
    }
  };

  return (
    <button id="home-button" onClick={handleClick}>
      Home
    </button>
  );
};

export default HomeButton;
