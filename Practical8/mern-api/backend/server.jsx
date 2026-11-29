// a. Create a Simple REST API Using Express
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;
// /GET  API to Retrieve Data
app.get("/", (req, res) => {
  res.send("Welcome to MERN REST API");
});

// b. Implement a GET API to Retrieve Data
// GET /students

app.get("/students", async (req, res) => {
  const db = await connectDB();

  const students = await db
    .collection("students")
    .find()
    .toArray();

  res.json(students);
});

// d. Send Data from React Using POST Request
// POST /add-student

app.post("/add-student", async (req, res) => {
  const db = await connectDB();

  const result = await db
    .collection("students")
    .insertOne(req.body);

  res.json({
    message: "Student Added Successfully",
    result
  });
});

// e. Store Data in MongoDB
// Use another API:
// POST /save-student

app.post("/save-student", async (req, res) => {
  const db = await connectDB();

  await db.collection("students").insertOne(req.body);

  res.json({
    success: true,
    message: "Data Stored Successfully"
  });
});

// f. Display Stored Data in React
// Create another API
// GET /all-students
app.get("/all-students", async (req, res) => {
  const db = await connectDB();

  const students = await db
    .collection("students")
    .find()
    .toArray();

  res.json(students);
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});