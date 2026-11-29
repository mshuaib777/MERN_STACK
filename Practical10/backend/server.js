const express = require("express");
const cors = require("cors");
const { ObjectId } = require("mongodb");
const connectDB = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

// Insert User
app.post("/users", async (req, res) => {
  const db = await connectDB();

  const result = await db.collection("users").insertOne(req.body);

  res.json({
    message: "User Added Successfully",
    result,
  });
});

// Display Users
app.get("/users", async (req, res) => {
  const db = await connectDB();

  const users = await db.collection("users").find().toArray();

  res.json(users);
});

// Update User
app.put("/users/:id", async (req, res) => {
  const db = await connectDB();

  const result = await db.collection("users").updateOne(
    {
      _id: new ObjectId(req.params.id),
    },
    {
      $set: req.body,
    }
  );

  res.json({
    message: "User Updated Successfully",
    result,
  });
});

// Delete User
app.delete("/users/:id", async (req, res) => {
  const db = await connectDB();

  const result = await db.collection("users").deleteOne({
    _id: new ObjectId(req.params.id),
  });

  res.json({
    message: "User Deleted Successfully",
    result,
  });
});

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});