import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    axios.get("https://your-api-url/export").then(res => {
      setRecords(res.data);
    });
  }, []);

  function downloadCSV() {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Student,Subject,Date,Status"] +
      records.map(r => [r.userId, r.subjectId, r.date, r.status].join(","));
    const link = document.createElement("a");
    link.setAttribute("href", csvContent);
    link.setAttribute("download", "attendance.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div>
      <h2>Attendance records</h2>
      <button onClick={downloadCSV}>Export CSV</button>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={i}>
              <td>{r.userId}</td>
              <td>{r.subjectId}</td>
              <td>{r.date}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
