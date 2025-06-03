const axios = require("axios");
const { gradesStatisticsServiceBaseUrl } = require("../config/services");

exports.healthcheck = () => {
  return axios.get(`${gradesStatisticsServiceBaseUrl}/statistics/healthcheck`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};

exports.getStatisticsInfo = (req) => {
    const class_id = req.params.class_id;
    const exam_period = req.params.exam_period;
    return axios.get(
      `${gradesStatisticsServiceBaseUrl}/statistics/statistics_info/${class_id}/${exam_period}`,
      {
        headers: {
          "X-Trusted-Origin": "api-gateway",
          "x-observatory-auth": req.headers["x-observatory-auth"],
        },
      }
    );
  };