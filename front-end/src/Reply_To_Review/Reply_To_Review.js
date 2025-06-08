import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import config_frontend from "../config_frontend";
// import "./Ask_For_Review.css"; // reuse styles, or create a new CSS file

const ReplyToReview = () => {
  const { gradeId } = useParams();
  const location = useLocation();
  const { class_name, exam_period } = location.state || {};

  const [replyText, setReplyText] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        setMessage("Authentication token not found.");
        return;
      }

      const res = await fetch(`${config_frontend.apiGatewayUrl}/review/reply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OBSERVATORY-AUTH": token,
        },
        body: JSON.stringify({
          grade_id: parseInt(gradeId),
          reply_text: replyText,
        }),
      });

      const data = await res.json();

      if (data.status === "success") {
        setMessage("Your reply has been submitted successfully.");
      } else {
        setMessage(data.message || "Submission failed.");
      }
    } catch (err) {
      console.error("Error submitting reply:", err);
      setMessage("Something went wrong.");
    }
  };

  return (
    <div className="review-wrapper">
      <h1 className="review-title">Reply to Review Request</h1>

      <div className="ask-for-review-info">
        <p className="ask-for-review-label"><strong>Class:</strong> {class_name || "Unknown"}</p>
        <p className="ask-for-review-label"><strong>Exam Period:</strong> {exam_period || "Unknown"}</p>
      </div>

      <textarea
        className="review-input-box"
        placeholder="Write your reply here..."
        value={replyText}
        onChange={(e) => setReplyText(e.target.value)}
      />

      <button className="submit-button" onClick={handleSubmit}>
        Submit Reply
      </button>

      {message && <p className="review-message">{message}</p>}
    </div>
  );
};

export default ReplyToReview;
