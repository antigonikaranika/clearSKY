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

  // Function to handle the "Analytics" button click
  const handleViewStatisticsAdminClick = () => {
    navigate('/view_statistics');
  };

  return (
    <div className="admin-homepage-container">
     <h2 class="welcome-title">Welcome to clearSKY</h2>
      <Logout />

      <div className="buttons-container">
        {/* Manage Users Button */}
        <div className="button-container">
          <button className="path-button" onClick={handleManageUserClick}>
            Manage Users
            <p className="path-button-description">
            blablabla
            </p>
          </button>
        </div>

        {/* View Analytics Button */}
        <div className="button-container">
          <button className="path-button" onClick={handleViewStatisticsAdminClick}>
            View Course Statistics
            <p className="path-button-description">
            blablabla2
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstAdmin_Homepage;
