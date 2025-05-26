const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const { gradesProcessingServiceBaseUrl } = require("../config/services");

exports.healthcheck = () => {
  return axios.get(`${gradesProcessingServiceBaseUrl}/processing/healthcheck`, {
    headers: {
      "X-Trusted-Origin": "api-gateway",
    },
  });
};

exports.upload = (file, req) => {
  const form = new FormData();

  // Append the file
  form.append("xlsxFile", fs.createReadStream(file.path), file.originalname);

  // Append the other fields
  form.append("institution_id", req.body.institution_id);
  form.append("status", req.body.status);

  // Send the request
  return axios.post(
    `${gradesProcessingServiceBaseUrl}/processing/upload`,
    form,
    {
      headers: {
        ...form.getHeaders(), // includes multipart boundary
        "X-Trusted-Origin": "api-gateway",
        "x-observatory-auth": req.headers["x-observatory-auth"],
      },
    }
  );
};
