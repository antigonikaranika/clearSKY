import React, { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';
import config_frontend from '../config_frontend';
import "./Manage_Reviews.css";

const ManageReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [instructorName, setInstructorName] = useState("");
//   const [institutionId, setInstitutionId] = useState("");
  const [institutionName, setInstitutionName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
  const token = localStorage.getItem('authToken');
  if (!token) {
    setError('No authentication token found.');
    setLoading(false);
    return;
  }

  let instructorId;
  let inst_id;  // declare here so accessible outside try block

  try {
    const decoded = jwtDecode(token);
    instructorId = decoded.id;
    inst_id = decoded.institution_id;  // assign here

    // setInstitutionId(inst_id.toString());

    // Fetch instructor info
    fetch(`${config_frontend.apiGatewayUrl}/users/info/${instructorId}`, {
      headers: {
        "X-OBSERVATORY-AUTH": token,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setInstructorName(data.student?.full_name || "Unknown Instructor");
      })
      .catch((err) => {
        console.error("Instructor fetch error:", err);
        setInstructorName("Unknown Instructor");
      });
  } catch (err) {
    setError('Invalid token.');
    setLoading(false);
    return;
  }

  // Fetch institution name (inst_id is now defined)
  fetch(`${config_frontend.apiGatewayUrl}/institutions/inst_name/${inst_id}`, {
    headers: {
      "X-OBSERVATORY-AUTH": token,
    },
  })
    .then((res) => res.json())
    .then((data) => {
      setInstitutionName(data.institution_name || "Unknown Institution");
    })
    .catch((err) => {
      console.error("Institution fetch error:", err);
      setInstitutionName("Unknown Institution");
    });

    const fetchReviews = async () => {
      try {
        const response = await fetch(`${config_frontend.apiGatewayUrl}/review/${instructorId}`, {
          headers: {
            'X-OBSERVATORY-AUTH': token,
          },
        });
        // const data = await response.json();
        // if (data.status !== 'success') {
        //   throw new Error('Failed to fetch reviews.');
        // }
        if (response.status === 204 || response.status === 400) {
          setReviews([]);
          setLoading(false);
          return;
        }

        const data = await response.json();
        if (data.status !== 'success') {
          throw new Error('Failed to fetch reviews.');
        }


        const reviewsWithInfo = await Promise.all(
          data.reviews.map(async (review) => {
            const infoResponse = await fetch(`${config_frontend.apiGatewayUrl}/overview/review_info/${review.grade_id}`, {
              headers: {
                'X-OBSERVATORY-AUTH': token,
              },
            });
            const infoData = await infoResponse.json();
            if (infoData.status !== 'success') {
              throw new Error('Failed to fetch review info.');
            }
            return {
              ...review,
              ...infoData.info,
            };
          })
        );

        setReviews(reviewsWithInfo);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p>Error: {error}</p>;

const handleReplyToReviewClick = (grade_id, class_name, exam_period) => {
  console.log('Reply clicked for grade_id:', grade_id);
  navigate('/reply_to_review/' + grade_id, { state: { class_name, exam_period } });
};


 return (
    <div className="student-homepage-container">
      {/* Top bar optional */}
      <div className="top-bar-grades">
        <div className="student-info">
          <span className="student-name">{instructorName}, {institutionName} </span>
          {/* <span className="student-name">Review Requests</span> */}
        </div>
      </div>

      <div className="course-wrapper">
        <h1 className="course-title">Manage Grade Review Requests</h1>

        {loading ? (
          <p>Loading reviews...</p>
        ) : error ? (
          <p className="error-msg">{error}</p>
        ) : reviews.length === 0 ? (
          <p>No reviews submitted.</p>
        ) : (
          <>
            <div className="course-header-row">
              <span>Course</span>
              <span>Exam Period</span>
              <span>Student</span>
              <span>Review</span>
              <span>Actions</span>
            </div>

            <div className="course-list">
              {reviews.map((review, index) => (
                <div key={index} className="course-card-row">
                  <span>{review.class_name}</span>
                  <span>{review.exam_period}</span>
                  <span>{review.student_name}</span>
                  <div className="review-text-box">{review.review_text}</div>
                 <button
                    className="stats-button"
                    onClick={() => handleReplyToReviewClick(review.grade_id, review.class_name, review.exam_period)}
                    >
                    Reply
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

export default ManageReviews;
