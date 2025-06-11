import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logout from '../Logout/Logout';


const InstAdmin_Homepage = () => {
  const navigate = useNavigate();

  // Ensure that the user has a valid token to access this page
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login', { replace: true }); // Redirect to login if no token
    }
  }, [navigate]);

  // Function to handle the "Manage Users" button click
  const handleManageUserClick = () => {
    navigate('/manage_users');
  };

  // // Function to handle the "Analytics" button click
  // const handleViewStatisticsAdminClick = () => {
  //   navigate('/inst_admin_all_courses');
  // };
    const handleViewStatisticsAdminClick = () => {
    navigate('/institution_all_courses');
  };

  return (
    <div className="admin-homepage-container">
     <h2 className="welcome-title">Welcome to clearSKY</h2>
      <Logout />

      <div className="buttons-container">
        {/* Manage Users Button */}
        <div className="button-container">
          <button className="path-button" onClick={handleManageUserClick}>
            Manage Users
            <p className="path-button-description">
            Register a new user to your institution and/or update an existing user's password.
            </p>
          </button>
        </div>

        {/* View Analytics Button */}
        <div className="button-container">
          <button className="path-button" onClick={handleViewStatisticsAdminClick}>
            View Course Statistics
            <p className="path-button-description">
            View grading analytics and performance data across all courses.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstAdmin_Homepage;
