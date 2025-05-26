const axios = require("axios");
const { gradesReviewServiceBaseUrl } = require("../config/services");

exports.healthcheck = () => {
  return axios.get(`${gradesReviewServiceBaseUrl}/review/healthcheck`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};

exports.review = (data, req) => {
  return axios.post(`${gradesReviewServiceBaseUrl}/review/new`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.reply = (data, req) => {
  return axios.post(`${gradesReviewServiceBaseUrl}/review/reply`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};
