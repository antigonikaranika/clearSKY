import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logout from '../Logout/Logout';
import "./Manage_Users.css"

const Manage_Users = () => {
  const navigate = useNavigate();

  // Ensure that the user has a valid token to access this page
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login', { replace: true }); // Redirect to login if no token
    }
  }, [navigate]);

  // Function to handle the "Manage Users" button click
  const handleRegisterUserClick = () => {
    navigate('/register_user');
  };

  // Function to handle the "Analytics" button click
  const handleChangePasswordClick = () => {
    navigate('/change_password');
  };

  return (
    <div className="manage_users-homepage-container">
      <h2 className="small-welcome-title">Choose an Action</h2>
      
      <div className="small_buttons-container">
        {/* Register User Button */}
        <div className="small_button-container">
          <button className="path-small_button" onClick={handleRegisterUserClick}>
            Register a New User
            <p className="path-small_button-description">
            Create a new user account and assign them to an institution.
            </p>
          </button>
        </div>
  
        {/* Change Password Button */}
        <div className="small_button-container">
          <button className="path-small_button" onClick={handleChangePasswordClick}>
          Change a User's Password
            <p className="path-small_button-description">
              Update passwords for existing users.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
  
};

export default Manage_Users;
