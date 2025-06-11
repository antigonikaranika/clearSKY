import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logout from '../Logout/Logout';
import "./Instructor_Homepage.css"

const InstructorHomePage = () => {
  const navigate = useNavigate();
  const [institutionId, setInstitutionId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');

    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    try {
      const decoded = JSON.parse(atob(token.split('.')[1]));
      setInstitutionId(decoded.institution_id);
    } catch (err) {
      console.error('Failed to decode token:', err);
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  // Navigation handlers
  const handleUploadGradesClick = () => {
    navigate('/upload_grades');
  };

  const handleViewStatisticsClick = () => {
    navigate('/institution_all_courses');
  };

  const handleManageReviewsClick = () => {
    navigate('/manage_reviews');
  };

  if (!institutionId) return <p>Loading...</p>;

  return (
    <div className="admin-homepage-container">
      <h2 className="welcome-title">Welcome to clearSKY</h2>
      <Logout />

      <div className="buttons-container">
        {/* Upload Grades */}
        <div className="button-container">
          <button className="instr-path-button" onClick={handleUploadGradesClick}>
            Upload Grades
            <p className="instr-path-button-description">
              Easily upload and manage your students’ grades by submitting course results via Excel files.
            </p>
          </button>
        </div>

        {/* View Course Statistics */}
        <div className="button-container">

          <button className="instr-path-button" onClick={handleViewStatisticsClick}>
            View Course Statistics
            <p className="instr-path-button-description">
              Gain insights into student performance and grading patterns to support data-driven decisions.
            </p>
          </button>
        </div>

        {/* See Reviews */}
        <div className="button-container">
          <button className="instr-path-button" onClick={handleManageReviewsClick}>
            Manage Review Requests
            <p className="instr-path-button-description">
              Access and respond to student feedback and grade review requests efficiently.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructorHomePage;




// import React, { useEffect, useState } from "react";
// import UploadGradesForm from "../Upload_Grades_Form/Upload_Grades_Form";
// import { jwtDecode } from 'jwt-decode';

// const InstructorHomePage = () => {
//   const [institutionId, setInstitutionId] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("authToken");

//     if (token) {
//       try {
//         const decoded = jwtDecode(token);
//         setInstitutionId(decoded.institution_id); // Adjust the key name to match your token structure
//       } catch (err) {
//         console.error("Failed to decode token:", err);
//       }
//     }
//   }, []);

//   if (!institutionId) {
//     return <p>Loading...</p>; // Or redirect or error message
//   }

//   return (
//     <div>
//       <h1>Instructor Dashboard</h1>
//       <UploadGradesForm institution_id={institutionId} />
//     </div>
//   );
// };

// export default InstructorHomePage;
