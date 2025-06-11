import React from "react";
import { useNavigate } from "react-router-dom";
// import "./HomeButton.css";

const AllCoursesButton = ({ isAuthenticated, userDetails }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (userDetails?.role_id === 2 || userDetails?.role_id === 3) {
      navigate("/institution_all_courses");
    } else {
      navigate("/"); // default fallback
    }
  };

  return (
    <button id="home-button" onClick={handleClick}>
      All Courses
    </button>
  );
};

export default AllCoursesButton;
