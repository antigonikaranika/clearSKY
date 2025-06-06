import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Highcharts, { color } from "highcharts";
import HighchartsReact from "highcharts-react-official";
import config_frontend from "../config_frontend";
import QuestionChartsGrid from "../Question_Charts_Grid.js/Question_Charts_Grid";

const ViewStatistics = () => {
  const { state } = useLocation();
  const { class_id, exam_period, class_name } = state;


  const [totalGrades, setTotalGrades] = useState([]);
  const [questionGrades, setQuestionGrades] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) return setError("No authentication token found.");

        const res = await fetch(
          `${config_frontend.apiGatewayUrl}/statistics/statistics_info/${class_id}/${exam_period}`,
          { headers: { "X-OBSERVATORY-AUTH": token } }
        );

        if (res.status === 204) {
            setError("No available statistics for this course.");
            return;
        }
        const data = await res.json();
        if (!res.ok || data.status !== "success") {
          throw new Error(data.message || "Failed to fetch statistics.");
        }

        setTotalGrades(data.totalGrades);
        setQuestionGrades(data.questionGrades);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    })();
  }, [class_id, exam_period]);

  const totalGradesOptions = {
    chart: { type: "column" },
    title: { text: "Total Grade Distribution" },
    legend: { enabled: false },
    xAxis: {
      categories: totalGrades.map(g => g.grade_value.toString()),
      title: { text: "Grade Value" },
    },
    yAxis: {
      title: { text: "Number of Students" },
      allowDecimals: false,
    },
    series: [{
      name: "Students",
      data: totalGrades.map(g => g.student_count),
      color: "#800020",
    }],
  };

  if (error) return <div className="error-msg">{error}</div>;

  return (
    <div className="statistics-page" style={{  padding: "1rem 2rem", maxWidth: "100%" }}>
      <h1 style={{ textAlign: "center", marginBottom: "1rem" ,color: "#800020"}}>
            {class_name} – {exam_period}
      </h1>
      <h2 style={{ textAlign: "center", marginBottom: "2rem" , fontSize: "30px"  }}>
        Statistics Overview
      </h2>


      <div
        style={{
          width: "70%",
          margin: "0 auto 2rem auto",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: "10px",
          background: "#fff",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <HighchartsReact highcharts={Highcharts} options={totalGradesOptions} />
      </div>

      <QuestionChartsGrid questionGrades={questionGrades} />
    </div>
  );
};

export default ViewStatistics;
