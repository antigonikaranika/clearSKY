const axios = require("axios");
const { gradesOverviewServiceBaseUrl } = require("../config/services");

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
