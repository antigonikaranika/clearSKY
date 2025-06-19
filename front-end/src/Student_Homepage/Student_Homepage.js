import React, { useEffect, useState } from "react";
import config_frontend from "../config_frontend";
import { jwtDecode } from "jwt-decode";

import { useNavigate } from "react-router-dom";
import './Student_Homepage.css'


const StudentHomepage = () => {
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          setError("No authentication token found.");
          return;
        }

        const decoded = jwtDecode(token);
        const institution_id = decoded.institution_id;

        const response = await fetch(
          `${config_frontend.apiGatewayUrl}/overview/all_classes/${institution_id}`,
          {
            headers: {
              "X-OBSERVATORY-AUTH": token,
            },
          }
        );

        if (response.status === 204) {
          setError("No classes found for your institution.");
          return;
        }

        const data = await response.json();
        
        if (response.ok) {
          setClasses(data.classes);
        } else {
          throw new Error(data.message || "Failed to fetch classes.");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      }
    };

    fetchClasses();
  }, []);

  const handleViewStatistics = (g) => {
    navigate("/view_statistics", {
      state: {
        class_id: g.class_id,
        exam_period: g.exam_period,
        class_name: g.class_name,
      },
    });
  };



  // Function to handle the "Analytics" button click
  const handleMyCoursesButton = () => {
    navigate('/my_courses');
  };

  if (error) return <div className="error-msg">{error}</div>;

return (
  <div className="student-homepage-container">
    <div className="top-bar">
      <button
        className="my-courses-button"
        onClick={handleMyCoursesButton}
      >
        Go to my Courses
      </button>
    </div>

    <div className="course-wrapper">
      <h1 className="course-title">Available Course Statistics</h1>

      {classes.length === 0 ? (
        <div>No courses found.</div>
      ) : (
        <>
          <div className="course-header-row">
            <span>Course Name</span>
            <span>Exam Period</span>
            <span>Initial Grades Submission</span>
            <span>Final Grades Submission</span>
            <span>Actions</span>
          </div>

          <div className="course-list">
            {classes.map((course, index) => (
              <div key={index} className="course-card-row">
                <span>{course.class_name}</span>
                <span>{course.exam_period}</span>
                <span>{course.date_added}</span>
                <span>{course.date_finalized ? course.date_finalized : "Pending"}</span>
                <button
                  className={course.date_finalized ? "stats-button" : "stats-button disabled-button"}
                  onClick={() => handleViewStatistics(course)}
                  disabled={!course.date_finalized}
                  style={{
                    cursor: course.date_finalized ? "pointer" : "not-allowed",
                    opacity: course.date_finalized ? 1 : 0.3,
                  }}
                >
                  View Statistics
                </button>

              </div>
            ))}
          </div>
        </>
      )}
    </div>
  </div>
);


};

export default StudentHomepage;



