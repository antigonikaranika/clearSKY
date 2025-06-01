import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import config_frontend from "../config_frontend";

const MyCourses = () => {
  const [grades,            setGrades]            = useState([]);
  const [student,           setStudent]           = useState(null);
  const [reviewedGrades,    setReviewedGrades]    = useState(new Set()); // grade_ids that ALREADY have a review
  const [error,             setError]             = useState("");

  const navigate = useNavigate();

  /* -----------------------------------------------------------
   * 1)  Fetch grades & student info
   * 2)  Ask backend which of those grade‑ids already have reviews
   * ----------------------------------------------------------- */
  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) { setError("No authentication token found."); return; }

        const { id: student_id } = jwtDecode(token);

        /* ---- GRADES -------------------------------------------------- */
        const gradesRes = await fetch(
          `${config_frontend.apiGatewayUrl}/overview/grades/${student_id}`,
          { headers: { "X-OBSERVATORY-AUTH": token } }
        );

        if (gradesRes.status === 204) { setError("You have not registered to any class at all?"); return; }
        const gradesData = await gradesRes.json();
        if (!gradesRes.ok) throw new Error(gradesData.message || "Failed to fetch grades.");

        setGrades(gradesData.grades);

        /* ---- STUDENT INFO ------------------------------------------- */
        const infoRes = await fetch(
          `${config_frontend.apiGatewayUrl}/users/info/${student_id}`,
          { headers: { "X-OBSERVATORY-AUTH": token } }
        );
        const infoData = await infoRes.json();
        if (infoRes.ok) setStudent(infoData.student);
        else            throw new Error(infoData.message || "Failed to fetch student info.");

        /* ---- REVIEW‑CHECK (ONE round‑trip!) ------------------------- */
        const gradeIDs = gradesData.grades.map(g => g.grade_id);          // [ 1, 2, 3, … ]
        if (gradeIDs.length) {
          const reviewRes = await fetch(
            `${config_frontend.apiGatewayUrl}/review/check`,
            {
              method : "POST",
              headers : {
                "Content-Type"      : "application/json",
                "X-OBSERVATORY-AUTH": token
              },
              body : JSON.stringify({ gradesIDs: gradeIDs })
            }
          );
          const reviewJSON = await reviewRes.json();
          if (reviewRes.ok && reviewJSON.status === "success") {
            const alreadyReviewed = Object.entries(reviewJSON.reviews)
              .filter(([, v]) => v.status === true)
              .map(([k]) => Number(k));

            // Combine once, then remove sessionStorage (since the backend is now in sync)
            const sessionReviewed = JSON.parse(sessionStorage.getItem("reviewedGrades") || "[]");
            const combined = new Set([...alreadyReviewed, ...sessionReviewed]);
            setReviewedGrades(combined);
            sessionStorage.removeItem("reviewedGrades");

          }
        }

      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      }
    })();
  }, []);

  /* -----------------------------------------------------------
   *  NAVIGATION HELPERS
   * ----------------------------------------------------------- */
  const viewMyGrades   = ()      => navigate("/my_grades");
  const askForReview   = (g)     =>
    navigate(`/ask_for_review/${g.grade_id}`, { state:{ class_name: g.class_name, exam_period: g.exam_period }});
  const viewReviewStat = (id)    =>
    navigate("/view_review_status", { state:{ grade_id: id }});

  if (error) return <div className="error-msg">{error}</div>;

  return (
    <div className="student-homepage-container">
      {/* Top‑bar with student info */}
      <div className="top-bar-grades">
        <div className="student-info">
          <span className="student-name">{student?.full_name},</span>
          <span className="student-email">{student?.email}</span>
        </div>
      </div>

      {/* Courses table */}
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
              {grades.map(course => {
                const isClosed   = course.grade_status !== 0;
                const hasReview  = reviewedGrades.has(course.grade_id);
                return (
                  <div key={course.grade_id} className="course-card-row">
                    <span>{course.class_name}</span>
                    <span>{course.exam_period}</span>
                    <span>{isClosed ? "Closed" : (course.date_finalized || "Open")}</span>

                    <div className="button-container">
                      {/* VIEW MY GRADES */}
                      <button className="stats-button" onClick={viewMyGrades}>
                        View My Grades
                      </button>

                      {/* ASK FOR REVIEW */}
                      <button
                        className={`stats-button ${ (isClosed || hasReview) ? "disabled-button" : "" }`}
                        disabled={isClosed || hasReview}
                        onClick={() => askForReview(course)}
                      >
                        Ask for Review
                      </button>

                      {/* VIEW REVIEW STATUS */}
                      <button
                        className={`stats-button ${ isClosed ? "disabled-button" : "" }`}
                        disabled={isClosed}
                        onClick={() => viewReviewStat(course.grade_id)}
                      >
                        View Review Status
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
