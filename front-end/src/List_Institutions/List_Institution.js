// List_Institutions.js
import React, { useEffect, useState } from "react";
import config_frontend from "../config_frontend";
import "./List_Institutions.css"; // Optional: add styling here

const List_Institutions = ({ institutions, error }) => {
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
