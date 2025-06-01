const axios = require("axios");
const {
  gradesReviewServiceBaseUrl,
  gradesOverviewServiceBaseUrl,
} = require("../config/services");

const { BadRequest, NoContent } = require("../customErrors");

exports.healthcheck = () => {
  return axios.get(`${gradesReviewServiceBaseUrl}/review/healthcheck`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};

exports.newReview = (data, req) => {
  return axios.post(`${gradesReviewServiceBaseUrl}/review/new`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.newReply = (data, req) => {
  return axios.post(`${gradesReviewServiceBaseUrl}/review/reply`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.getReply = (req) => {
  const grade_id = req.params.grade_id;
  return axios.get(`${gradesReviewServiceBaseUrl}/review/reply/${grade_id}`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.checkReview = (req) => {
  return axios.post(`${gradesReviewServiceBaseUrl}/review/check`, req.body, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.getInstructorReviews = async (req) => {
  const { instructor_id } = req.params;

  // 1. Call Grades Overview Service to get grade IDs
  const gradesResponse = await axios.get(
    `${gradesOverviewServiceBaseUrl}/overview/instructor/grades/${instructor_id}`,
    {
      headers: {
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    }
  );

  const gradeIDs = gradesResponse.data["gradeIDs"];

  if (!Array.isArray(gradeIDs) || gradeIDs.length === 0) {
    throw new BadRequest("No valid grade IDs list was provided.");
  }

  // 2. Call Grades Review Service to get reviews for those grade IDs
  return axios.post(
    `${gradesReviewServiceBaseUrl}/review/byGradeIds`,
    { gradeIDs },
    {
      headers: {
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    }
  );
};
