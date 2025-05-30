import React, { useEffect, useState } from "react";
import config_frontend from "../config_frontend";
import { jwtDecode } from "jwt-decode";

import { useNavigate } from "react-router-dom";



const MyCourses = () => {
  const [grades, setGrades] = useState([]);
  const [student, setStudent] = useState(null);

  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          setError("No authentication token found.");
          return;
        }

        const decoded = jwtDecode(token);
        const student_id = decoded.id;
        console.log(student_id);
        console.log(`${config_frontend.apiGatewayUrl}/overview/grades/${student_id}`);
        const response_grades = await fetch(
          `${config_frontend.apiGatewayUrl}/overview/grades/${student_id}`,
          {
            headers: {
              "X-OBSERVATORY-AUTH": token,
            },
          }
        );

        if (response_grades.status === 204) {
          setError("You have not registered to any class at all?");
          return;
        }

        const grades_data = await response_grades.json();
        
        if (response_grades.ok) {
          setGrades(grades_data.grades);
        } else {
          throw new Error(grades_data.message || "Failed to fetch grades.");
        }
              
        // Fetch student info
        const infoRes = await fetch(`http://localhost:4000/users/info/${student_id}`, {
            headers: {
            "X-OBSERVATORY-AUTH": token,
            },
        });

        const infoData = await infoRes.json();
        if (infoRes.ok) {
            setStudent(infoData.student);
        } else {
            throw new Error(infoData.message || "Failed to fetch student info.");
        }




      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      }
    };

    fetchData();
  }, []);

//   const handleSeeStats = (classId) => {
//     // You can route to /class/:id/statistics or similar
//     navigate(`/student/class/${classId}/statistics`);
//   };

  // Function to handle the "Analytics" button click
  const handleViewMyGradesButton = () => {
    navigate('/my_grades');
  };

  if (error) return <div className="error-msg">{error}</div>;

return (
  <div className="student-homepage-container">
        <div className="top-bar-grades">
            <div className="student-info">
                <span className="student-name">{student?.full_name},</span>
                <span className="student-email">{student?.email}</span>
            </div>
        </div>

    <div className="course-wrapper">
      <h1 className="course-title">My Courses</h1>

      {grades.length === 0 ? (
        <div>No courses found.</div>
      ) : (
        <>
          <div className="course-header-row">
            <span>Course Name</span>
            <span>Exam Period</span>
            <span>Grading Status</span>
            <span>Actions</span>
          </div>

          <div className="course-list">
            {grades.map((course, index) => (
                <div key={index} className="course-card-row">
                    <span>{course.class_name}</span>
                    <span>{course.exam_period}</span>
                    <span>{course.grade_status === 0 ? course.date_finalized || "Open" : "Closed"}</span>
                <div className="button-container">
                    <button className="stats-button" onClick={handleViewMyGradesButton}> 
                        View My Grades 
                    </button>
                    <button
                    className={`stats-button ${course.grade_status !== 0 ? "disabled-button" : ""}`}
                    disabled={course.grade_status !== 0}
                    >
                    Ask for Review
                    </button>

                    <button className="stats-button">View Review Status</button>
                </div>
              </div>
               
            ))}
          </div>
        </>
      )}
    </div>
  </div>
);


};

export default MyCourses;



