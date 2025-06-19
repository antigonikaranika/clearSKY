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

exports.checkExcel = (file, req) => {
  const form = new FormData();

  // Append the file
  form.append("xlsxFile", fs.createReadStream(file.path), file.originalname);

  // Append the other fields
  form.append("institutionID", req.body.institutionID);
  form.append("courseName", req.body.courseName);
  form.append("examPeriod", req.body.examPeriod);
  form.append("numOfGrades", req.body.numOfGrades);
  form.append("status", req.body.status);

  // Send the request
  return axios.post(
    `${gradesProcessingServiceBaseUrl}/processing/check`,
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

exports.upload = (file, req) => {
  const form = new FormData();

  // Append the file
  form.append("xlsxFile", fs.createReadStream(file.path), file.originalname);

  // Append the other fields
  form.append("institutionID", req.body.institutionID);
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
