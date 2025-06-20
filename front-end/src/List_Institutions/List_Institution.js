// List_Institutions.js
import React, { useEffect, useState } from "react";
import config_frontend from "../config_frontend";
import "./List_Institutions.css"; // Optional: add styling here

const List_Institutions = ({ institutions, error }) => {
  // const [institutions, setInstitutions] = useState([]);
  // const [error, setError] = useState("");

  // useEffect(() => {
  //   const fetchInstitutions = async () => {
  //     try {
  //       const response = await fetch(`${config_frontend.apiGatewayUrl}/institutions/list`, {
  //         headers: {
  //           "X-OBSERVATORY-AUTH": localStorage.getItem("authToken"),
  //         },
  //       });

  //       if (response.status === 204) {
  //         setError("No institutions found.");
  //         return;
  //       }

  //       const data = await response.json();
  //       console.log(data['rows']);
  //       if (!response.ok) {
  //         throw new Error(data.message || "Failed to fetch institutions.");
  //       }

  //       setInstitutions(data['rows']);
  //     } catch (err) {
  //       console.error("Error fetching institutions:", err);
  //       setError(err.message || "Something went wrong.");
  //     }
  //   };

  //   fetchInstitutions();
  // }, []);

  return (
    <div className="institution-list-wrapper">
      <h1 className="institution-list-title">Registered Institutions</h1>
      {error && <div className="institution-list-error">{error}</div>}
      {!error && institutions.length > 0 && (
        <ul className="institution-list">
          {institutions.map((inst) => (
            <li key={inst.id} className="institution-list-item">
              <strong>{inst.name}</strong><br />
              {inst.street_address}, {inst.city} - {inst.zip_code}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default List_Institutions;
