import React from "react";
import { useNavigate } from "react-router-dom";
// import "./HomeButton.css";

const MyCoursesButton = ({ isAuthenticated, userDetails }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (userDetails?.role_id === 1) {
      navigate("/my_courses");
    } else {
      navigate("/"); // default fallback
    }
  };

  return (
    <button id="home-button" onClick={handleClick}>
      My Courses
    </button>
  );
};

export default MyCoursesButton;
