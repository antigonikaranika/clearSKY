const axios = require("axios");
const { userManagementServiceBaseUrl } = require("../config/services");

exports.login = (data) => {
  console.log(data);
  return axios.post(`${userManagementServiceBaseUrl}/users/login`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};

exports.logout = (data, req) => {
  return axios.post(`${userManagementServiceBaseUrl}/users/logout`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.register = (data, req) => {
  return axios.post(`${userManagementServiceBaseUrl}/users/register`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.changePasswd = (data, req) => {
  return axios.post(
    `${userManagementServiceBaseUrl}/users/change/password`,
    data,
    {
      headers: {
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    }
  );
};

exports.healthcheck = () => {
  return axios.get(`${userManagementServiceBaseUrl}/users/healthcheck`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};

exports.getUserInfo = (req) => {
  const id = req.params.id;
  return axios.get(`${userManagementServiceBaseUrl}/users/info/${id}`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};
