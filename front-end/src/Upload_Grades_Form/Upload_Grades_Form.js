import React, { useState, useEffect, useRef } from "react";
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
  const [courseName, setCourseName] = useState("");
  const [examPeriod, setExamPeriod] = useState("");
  const [numOfGrades, setNumOfGrades] = useState("");

  const fileInputRef = useRef(null);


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
    formData.append("institutionID", institutionId);
    formData.append("status", status);
  const token = localStorage.getItem("authToken");

    // Step 1: Prepare FormData for structure check
    const checkFormData = new FormData();
    checkFormData.append("xlsxFile", xlsxFile);
    checkFormData.append("institutionID", institutionId);
    checkFormData.append("courseName", courseName);
    checkFormData.append("examPeriod", examPeriod);
    checkFormData.append("numOfGrades", numOfGrades);
    checkFormData.append("status", status);

    try {
      // Step 2: First call /processing/check
      const checkRes = await fetch(`${config_frontend.apiGatewayUrl}/processing/check`, {
        method: "POST",
        headers: {
          "X-OBSERVATORY-AUTH": token,
        },
        body: checkFormData,
      });

      // if (checkRes.status !== 200) {
      //   const errData = await checkRes.json();
      //   throw new Error(errData.message || "File structure check failed.");
      // }
      const checkData = await checkRes.json();
      if (checkRes.status!==200 || !checkRes.ok || checkData.status !== "success") {
        throw new Error(checkData.info || checkData.message || "Structure check failed.");
      }

      // Step 3: If check is successful, proceed to upload
      const uploadFormData = new FormData();
      uploadFormData.append("xlsxFile", xlsxFile);
      uploadFormData.append("institutionID", institutionId);
      uploadFormData.append("status", status);

      const uploadRes = await fetch(`${config_frontend.apiGatewayUrl}/processing/upload`, {
        method: "POST",
        headers: {
          "X-OBSERVATORY-AUTH": token,
        },
        body: uploadFormData,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok || uploadData.status !== "success") {
        throw new Error(uploadData.info || uploadData.message || "Upload failed.");
      }

      setMessage(uploadData.message);
      setError("");
      setXlsxFile(null);
      setCourseName("");
      setExamPeriod("");
      setNumOfGrades("");
      fileInputRef.current.value = null;
      setXlsxFile(null);

    } catch (err) {
      console.error("Upload/check error:", err);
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
        <label className="form-label">Course Name</label>

        <input
          type="text"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          required
          className="form-input"
        />

        <label className="form-label">Exam Period</label>
        <input
          type="text"
          value={examPeriod}
          onChange={(e) => setExamPeriod(e.target.value)}
          required
          className="form-input"
        />

        <label className="form-label">Number of Grades</label>
        <input
          type="number"
          value={numOfGrades}
          onChange={(e) => setNumOfGrades(e.target.value)}
          required
          className="form-input"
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
          ref={fileInputRef}
          className="form-input"
        />

        <button
          type="submit"
          className="form-button"
          disabled={!xlsxFile || !courseName || !examPeriod || !numOfGrades}
          title={!xlsxFile ? "Please fill all the fields" : ""}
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




  //   checkFormData.append("courseName", courseName);
  //   checkFormData.append("examPeriod", examPeriod);
  //   checkFormData.append("numOfGrades", numOfGrades);
  //   checkFormData.append("status", status);

  //   // console.log("File received:", xlsxFile);
  //   // console.log("File mimetype:", xlsxFile.mimetype);
  //   // console.log("Body:", req.body);

  //   try {
  //     const token = localStorage.getItem("authToken");

  //     const res = await fetch(
  //       `${config_frontend.apiGatewayUrl}/processing/upload`,
  //       {
  //         method: "POST",
  //         headers: {
  //           "X-OBSERVATORY-AUTH": token,
  //         },
  //         body: formData,
  //       }
  //     );

  //     const data = await res.json();

  //     console.log("Backend response:", data);

  //     if (!res.ok || data.status !== "success") {
  //       throw new Error(data.message || "Upload failed.");
  //     }

  //     setMessage(data.message);
  //     setError("");
  //     setXlsxFile(null);
  //   } catch (err) {
  //     console.error("Upload error:", err);
  //     setError(err.message);
  //     setMessage("");
  //   }
  // };