// Inside your route (or a separate component)
import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import config_frontend from "../config_frontend";
import List_Institutions from "../List_Institutions/List_Institution";
import Register_Institution from "../Register_Institution/Register_Institution";

const InstitutionPage = ({ isAuthenticated, userDetails }) => {
  const [institutions, setInstitutions] = useState([]);
  const [error, setError] = useState("");

  const fetchInstitutions = async () => {
    try {
      const response = await fetch(`${config_frontend.apiGatewayUrl}/institutions/list`, {
        headers: {
          "X-OBSERVATORY-AUTH": localStorage.getItem("authToken"),
        },
      });

      if (response.status === 204) {
        setInstitutions([]);
        setError("No institutions found.");
        return;
      }

      const data = await response.json();
      setInstitutions(data.rows);
      setError("");
    } catch (err) {
      console.error("Error fetching institutions:", err);
      setError(err.message || "Something went wrong.");
    }
  };

  useEffect(() => {
    fetchInstitutions();
  }, []);

  if (!(isAuthenticated && userDetails?.username === "admin")) {
    return <Navigate to="/" replace />;
  }

    return (
        <div className="institution-page-container">
            <List_Institutions institutions={institutions} error={error} />
            <Register_Institution onInstitutionAdded={fetchInstitutions} />
        </div>
    );

};

export default InstitutionPage;
