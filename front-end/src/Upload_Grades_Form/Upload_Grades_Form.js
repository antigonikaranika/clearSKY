import React, { useState, useEffect } from "react";
import config_frontend from "../config_frontend";
import { jwtDecode } from "jwt-decode";

const UploadGradesForm = ({ institution_id }) => {
  const [xlsxFile, setXlsxFile] = useState(null);
  const [status, setStatus] = useState("temp");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [institutionName, setInstitutionName] = useState("");
  const [institutionId, setInstitutionId] = useState("");
  const [instructorName, setInstructorName] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      setError("No authentication token found.");
      return;
    }

    try {
      const decoded = jwtDecode(token);
      const inst_id = decoded.institution_id;
      const user_id = decoded.id;

      if (!inst_id || !user_id) {
        setError("Institution ID/User ID not found in token.");
        return;
      }

      setInstitutionId(inst_id.toString());

      // Fetch instructor info
      fetch(`${config_frontend.apiGatewayUrl}/users/info/${user_id}`, {
        headers: {
          "X-OBSERVATORY-AUTH": token,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setInstructorName(data.student?.full_name || "Unknown Instructor");
        })
        .catch((err) => {
          console.error("Instructor fetch error:", err);
          setInstructorName("Unknown Instructor");
        });

      // Fetch institution name
      fetch(
        `${config_frontend.apiGatewayUrl}/institutions/inst_name/${inst_id}`,
        {
          headers: {
            "X-OBSERVATORY-AUTH": token,
          },
        }
      )
        .then((res) => res.json())
        .then((data) => {
          setInstitutionName(data.institution_name || "Unknown Institution");
        })
        .catch((err) => {
          console.error("Institution fetch error:", err);
          setInstitutionName("Unknown Institution");
        });
    } catch (err) {
      setError("Invalid token.");
    }
  }, []);

  const handleFileChange = (e) => {
    setXlsxFile(e.target.files[0]);
    setError("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!xlsxFile) {
      return setError("Please upload an Excel (.xlsx) file.");
    }

    const formData = new FormData();
    formData.append("xlsxFile", xlsxFile);
    formData.append("institution_id", institutionId);
    formData.append("status", status);

    // console.log("File received:", xlsxFile);
    // console.log("File mimetype:", xlsxFile.mimetype);
    // console.log("Body:", req.body);

    try {
      const token = localStorage.getItem("authToken");

      const res = await fetch(
        `${config_frontend.apiGatewayUrl}/processing/upload`,
        {
          method: "POST",
          headers: {
            "X-OBSERVATORY-AUTH": token,
          },
          body: formData,
        }
      );

      const data = await res.json();

      console.log("Backend response:", data);

      if (!res.ok || data.status !== "success") {
        throw new Error(data.message || "Upload failed.");
      }

      setMessage(data.message);
      setError("");
      setXlsxFile(null);
    } catch (err) {
      console.error("Upload error:", err);
      setError(err.message);
      setMessage("");
    }
  };

  return (
    <div className="form-wrapper">
      <h1 className="form-title">Upload Grades (.xlsx)</h1>
      <form onSubmit={handleSubmit} className="form-container">
        <label className="form-label">Instructor Name</label>
        <input
          type="text"
          value={instructorName}
          readOnly
          className="form-input bg-gray-100 text-gray-700 border-gray-300 cursor-not-allowed"
        />
        <label className="form-label">Institution</label>
        <input
          type="text"
          value={institutionName}
          readOnly
          className="form-input bg-gray-100 text-gray-700 border-gray-300 cursor-not-allowed"
        />

        <label className="form-label">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="form-input"
        >
          <option value="temp">Temporary</option>
          <option value="final">Final</option>
        </select>

        <label className="form-label">Select Excel File</label>
        <input
          type="file"
          accept=".xlsx, .xls"
          onChange={handleFileChange}
          required
          className="form-input"
        />

        <button
          type="submit"
          className="form-button"
          disabled={!xlsxFile}
          title={!xlsxFile ? "Please select a file to upload" : ""}
        >
          Upload Grades
        </button>

        {message && <div className="form-success-msg">{message}</div>}
        {error && <div className="form-error-msg">{error}</div>}
      </form>
    </div>
  );
};

export default UploadGradesForm;
