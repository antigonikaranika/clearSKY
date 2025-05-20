const axios = require("axios");
const { gradesOverviewServiceBaseUrl } = require("../config/services");

exports.healthcheck = () => {
    return axios.get(`${gradesOverviewServiceBaseUrl}/overview/healthcheck`, {
      headers: {
        "X-Trusted-Origin": "api-gateway",
      },
    });
  };

exports.getStudentInfo = (req) => {
  const id = req.params.id;
  return axios.get(`${gradesOverviewServiceBaseUrl}/overview/student/${id}`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.getStudentClasses = (req) => {
    const id = req.params.id;
    return axios.get(`${gradesOverviewServiceBaseUrl}/overview/classes/${id}`, {
      headers: {
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    });
  };