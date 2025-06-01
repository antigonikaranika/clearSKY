import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import config_frontend from "../config_frontend";
import "./Ask_For_Review.css";

const AskForReview = () => {
  const { gradeId } = useParams();
  const location = useLocation();
  const { class_name, exam_period } = location.state || {};

  const [reviewText, setReviewText] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        setMessage("Authentication token not found.");
        return;
      }

      const res = await fetch(`${config_frontend.apiGatewayUrl}/review/new`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OBSERVATORY-AUTH": token,
        },
        body: JSON.stringify({
          grade_id: parseInt(gradeId),
          review_text: reviewText,
        }),
      });

      const data = await res.json();

      if (data.status === "success") {
        setMessage("Review submitted successfully.");
        // Optionally store locally that this grade has a review
        const reviewed = JSON.parse(sessionStorage.getItem("reviewedGrades") || "[]");
        reviewed.push(parseInt(gradeId));
        sessionStorage.setItem("reviewedGrades", JSON.stringify(reviewed));
      } else {
        setMessage(data.info || "Submission failed.");
      }
    } catch (err) {
      console.error("Error submitting review:", err);
      setMessage("Something went wrong.");
    }
  };

  return (
    <div className="review-wrapper">
      <h1 className="review-title">Submit a Review Request</h1>

      <div className="ask-for-review-info">
        <p className="ask-for-review-label"><strong>Class:</strong> {class_name}</p>
        <p className="ask-for-review-label"><strong>Exam Period:</strong> {exam_period}</p>
      </div>

      <textarea
        className="review-input-box"
        placeholder="Write your review request here..."
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
      />

      <button className="submit-button" onClick={handleSubmit}>
        Submit Review
      </button>

      {message && <p className="review-message">{message}</p>}
    </div>
  );
};

export default AskForReview;
