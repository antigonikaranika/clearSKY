const axios = require("axios");
const { institutionsManagementServiceBaseUrl } = require("../config/services");

exports.register = (data, req) => {
  return axios.post(`${institutionsManagementServiceBaseUrl}/institutions/register`, data, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.healthcheck = () => {
  return axios.get(`${institutionsManagementServiceBaseUrl}/institutions/healthcheck`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};

exports.institutionsList = (req) => {
  return axios.get(`${institutionsManagementServiceBaseUrl}/institutions/list`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};

exports.inst_name = (req) => {
  const id = req.params.id;
  return axios.get(`${institutionsManagementServiceBaseUrl}/institutions/inst_name/${id}`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
      "x-observatory-auth": req.headers["x-observatory-auth"],
    },
  });
};
