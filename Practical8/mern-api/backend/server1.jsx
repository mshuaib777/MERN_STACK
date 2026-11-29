// Implement a GET API to Retrieve Data
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/students", async (req, res) => {
  const db = await connectDB();

  const students = await db
    .collection("students")
    .find()
    .toArray();

  res.json(students);
});

// d. Send Data from React to Server Using POST Request
// Backend (server.js)

// app.post("/students", async (req, res) => {
//   const db = await connectDB();

//   const result = await db
//     .collection("students")
//     .insertOne(req.body);

//   res.json(result);
// });

app.listen(5000, () => {
  console.log("Server Started");
});