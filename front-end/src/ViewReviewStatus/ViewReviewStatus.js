import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ViewReviewStatus.css"
import config_frontend from "../config_frontend";
const ViewReviewStatus = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { grade_id } = location.state || {};

  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchReply = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch(`${config_frontend.apiGatewayUrl}/review/reply/${grade_id}`, {
          headers: {
            "X-OBSERVATORY-AUTH": token,
          },
        });

        if (response.status === 204) {
          setStatus("pending");
          return;
        }

        const data = await response.json();

        if (response.status === 400 && data.status === "failed") {
          setStatus("not_found");
          setMessage(data.info);
        } else if (data.status === "success" && data.reply) {
          setStatus("success");
          setMessage(data.reply.text);
        } else {
          setStatus("error");
          setMessage("Unexpected response from server.");
        }
      } catch (err) {
        console.error("Failed to fetch review reply:", err);
        setStatus("error");
        setMessage("Something went wrong. Please try again later.");
      }
    };

    if (grade_id) {
      fetchReply();
    } else {
      setStatus("error");
      setMessage("No grade ID provided.");
    }
  }, [grade_id]);

  return (
    <div className="review-status-wrapper">
      <h1 className="review-status-title">Review Status</h1>

        {status === "loading" && <p className="review-status-error">Loading...</p>}
        {status === "pending" && <p className="review-status-error">Instructor has not replied yet.</p>}
        {status === "not_found" && <p className="review-status-error">{message}</p>}
        {status === "success" && (
        <div className="review-status-item">
            <p className="review-label"><strong>Instructor's Reply:</strong></p>
            <div className="reply-text-box">
                <p>{message}</p>
            </div>
        </div>
        )}

      {status === "error" && <p className="review-status-error">{message}</p>}


    </div>
  );
};

export default ViewReviewStatus;
