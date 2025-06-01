import React, { useEffect, useState } from "react";
import config_frontend from "../config_frontend";
import { jwtDecode } from "jwt-decode";

import { useNavigate } from "react-router-dom";

import "./My_Grades.css"

const MyGrades = () => {
  const [gradesData, setGradesData] = useState(null);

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
        console.log(`${config_frontend.apiGatewayUrl}/overview/grades_details/${student_id}`);
        const response_grades = await fetch(
          `${config_frontend.apiGatewayUrl}/overview/grades_details/${student_id}`,
          {
            headers: {
              "X-OBSERVATORY-AUTH": token,
            },
          }
        );

        if (response_grades.status === 204) {
          setError("You don't have a grade for this course");
          return;
        }

        const grades_data = await response_grades.json();
        
        if (response_grades.ok) {
          setGradesData(grades_data);
        } else {
          throw new Error(grades_data.message || "Failed to fetch grades.");
        }
              
        // Fetch student info
        const infoRes = await fetch(`${config_frontend.apiGatewayUrl}/users/info/${student_id}`, {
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
        {/* <div className="top-bar-grades">
            <div className="student-info">
                <span className="student-name">{student?.full_name},</span>
                <span className="student-email">{student?.email}</span>
            </div>
        </div> */}

        <div className="grades-details-container">
  <h2 className="grades-title">Grade Breakdown:</h2>

  {gradesData ? (
    <>
      <div className="total-grade">Total Grade: {gradesData?.total_grade}</div>

      <table className="grades-table">
        <thead>
          <tr>
            <th>Question ID</th>
            <th>Grade</th>
            <th>Weight</th>
          </tr>
        </thead>
        <tbody>
          {gradesData.questions.map((q) => (
            <tr key={q.question_id}>
              <td><strong>{q.question_id}</strong></td>
              <td>{q.question_grade}</td>
              <td>{q.question_weight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  ) : (
    <div>Loading grade details...</div>
  )}
</div>

  </div>
);


};

export default MyGrades;



