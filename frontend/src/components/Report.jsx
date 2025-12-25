import { useEffect, useState } from "react";
import ProgressBar from "./ProgressBar";

function Report() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/report")
      .then(res => res.json())
      .then(data => setReport(data));
  }, []);

  if (!report) return <p>Loading...</p>;

  const getFeedback = (score) => {
    if (score >= 8) return "Excellent performance with strong control.";
    if (score >= 6) return "Good performance with minor inaccuracies.";
    return "Needs improvement.";
  };

  return (
    <div className="report">
      <h2>Student Speaking Assessment Report</h2>
      <h3>{report.studentName}</h3>

      <div className="overall">
        <h4>Your Score :</h4>
        <h1>{report.overallScore} / 9</h1>
        <p>{getFeedback(report.overallScore)}</p>
      </div>

      <ProgressBar label="Pronunciation" value={report.scores.pronunciation} />
      <ProgressBar label="Fluency" value={report.scores.fluency} />
      <ProgressBar label="Vocabulary" value={report.scores.vocabulary} />
      <ProgressBar label="Grammar" value={report.scores.grammar} />
    </div>
  );
}

export default Report;
