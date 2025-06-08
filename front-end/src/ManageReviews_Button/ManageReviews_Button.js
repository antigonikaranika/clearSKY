import React from "react";
import { useNavigate } from "react-router-dom";


const ManageReviews_Button = ({ isAuthenticated, userDetails }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (userDetails?.role_id === 2) {
      navigate("/manage_reviews");
    } else {
      navigate("/"); // default fallback
    }
  };

  return (
    <button id="home-button" onClick={handleClick}>
      Manage Reviews
    </button>
  );
};

export default ManageReviews_Button;
