import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin_Homepage.css';
import Logout from '../Logout/Logout';

const Admin_Homepage = () => {
  const navigate = useNavigate();

  // Ensure that the user has a valid token to access this page
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login', { replace: true }); // Redirect to login if no token
    }
  }, [navigate]);

  // Function to handle the "Manage Users" button click
  const handleRegisterInstitutionClick = () => {
    navigate('/register_institution');
  };

  // Function to handle the "Analytics" button click
  const handleRegisterInstitutionAdminClick = () => {
    navigate('/register_institution_admin');
  };

  return (
    <div className="admin-homepage-container">
     <h2 class="welcome-title">Welcome to clearSKY</h2>
      <Logout />

      <div className="buttons-container">
        {/* Manage Users Button */}
        <div className="button-container">
          <button className="path-button" onClick={handleRegisterInstitutionClick}>
            Register Institution
            <p className="path-button-description">
            Add a new institution to the system. This allows you to start managing institution-specific data.
            </p>
          </button>
        </div>

        {/* View Analytics Button */}
        <div className="button-container">
          <button className="path-button" onClick={handleRegisterInstitutionAdminClick}>
            Register Institution's Admin
            <p className="path-button-description">
            Each institution needs an admin to manage users, students, and other related tasks. Register an admin here.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Admin_Homepage;
