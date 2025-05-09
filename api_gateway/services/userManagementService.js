const axios = require("axios");
const { userManagementServiceBaseUrl } = require("../config/services");

exports.login = (data) => {
  return axios.post(`${userManagementServiceBaseUrl}/users/login`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};
