const express = require("express");
const app = express();
const PORT = 3000;

const students = [
  { id: 1, name: "Arun", maths: 78 },
  { id: 2, name: "Bala", maths: 32 },
  { id: 3, name: "Chitra", maths: 45 },
  { id: 4, name: "Divya", maths: 90 },
  { id: 5, name: "Ezhil", maths: 28 }
];

// ✅ HOME ROUTE
app.get("/", (req, res) => {
  res.send(`
    <h1>Student Maths Filter API</h1>
    <p>Use the endpoint:</p>
    <ul>
      <li><b>/students</b></li>
      <li><b>/students?minMathsScore=40</b></li>
    </ul>
  `);
});

// STUDENTS API
app.get("/students", (req, res) => {
  const minMathsScore = parseInt(req.query.minMathsScore) || 0;

  const filteredStudents = students.filter(
    s => s.maths >= minMathsScore
  );

  res.json({
    minMathsScoreUsed: minMathsScore,
    students: filteredStudents
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
