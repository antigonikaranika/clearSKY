const axios = require("axios");
const { gradesOverviewServiceBaseUrl , userManagementServiceBaseUrl } = require("../config/services");
const { BadRequest, NoContent } = require("../customErrors");

exports.healthcheck = () => {
  return axios.get(`${gradesOverviewServiceBaseUrl}/overview/healthcheck`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};

exports.getGradesDetails = (req) => {
  const id = req.params.id;
  return axios.get(`${gradesOverviewServiceBaseUrl}/overview/grades_details/${id}`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.getGrades = (req) => {
  const student_id = req.params.student_id;
  return axios.get(
    `${gradesOverviewServiceBaseUrl}/overview/grades/${student_id}`,
    {
      headers: {
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    }
  );
};

exports.getAllClasses = (req) => {
  const institution_id = req.params.institution_id;
  return axios.get(
    `${gradesOverviewServiceBaseUrl}/overview/all_classes/${institution_id}`,
    {
      headers: {
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    }
  );
};

exports.getReviewInfo = async (req) => {
  const { grade_id } = req.params;

  // 1. Call Grades Service
  const gradeResponse = await axios.get(
    `${gradesOverviewServiceBaseUrl}/overview/review_info/${grade_id}`, 
    {
      headers: {
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    }
  );

  const { class_name, exam_period, user_id } = gradeResponse.data;

  // 2. Call User Service
  const userResponse = await axios.get(
    `${userManagementServiceBaseUrl}/users/info/${user_id}`,
    {
      headers: {
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    }
  );

  const student = userResponse.data.student;

  if (student.length === 0) {
    throw new NoContent();
  }

  // 3. Return combined response
  return {
    data: {
      status: "success",
      info: {
        class_name,
        exam_period,
        student_name: student.full_name,
      }
    },
    status: 200,
    statusText: 'OK',
    headers: {},
    config: {},
    request: {}
  };
};

