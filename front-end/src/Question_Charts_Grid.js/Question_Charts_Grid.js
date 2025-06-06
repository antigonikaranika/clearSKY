// components/QuestionChartsGrid.jsx
import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const QuestionChartsGrid = ({ questionGrades }) => {
  return (
    <div
      className="question-charts-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "1.5rem",
        justifyItems: "center",
        padding: "1rem",
      }}
    >
      {questionGrades.map((question, idx) => {
        const options = {
          chart: { type: "column" },
          title: { text: `Question ${question.question_id}` },
          legend: { enabled: false },
          xAxis: {
            categories: question.grades.map(g => g.grade_value.toString()),
            title: { text: "Grade Value" },
          },
          yAxis: {
            title: { text: "Number of Students" },
            allowDecimals: false,
          },
          series: [{
            name: "Students",
            data: question.grades.map(g => g.student_count),
            color: "#800020",
          }],
        };

        return (
          <div
            key={idx}
            style={{
              width: "100%",
              minWidth: "420px",
              maxWidth: "470px",
              padding: "0.5rem",
              border: "1px solid #eee",
              borderRadius: "10px",
              background: "#fafafa",
              boxShadow: "0 1px 4px rgba(0, 0, 0, 0.05)",
            }}
          >
            <HighchartsReact highcharts={Highcharts} options={options} />
          </div>
        );
      })}
    </div>
  );
};

export default QuestionChartsGrid;
