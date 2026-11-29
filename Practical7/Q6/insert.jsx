// Insert Document Using Node.js
const { MongoClient } = require("mongodb");

const url =
  "mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(url);

const insertData = async () => {
  try {
    await client.connect();

    const db = client.db("collegeDB");

    const collection = db.collection("students");

    const result = await collection.insertOne({
      name: "Aman",
      age: 22,
      course: "MERN",
      city: "Mahad"
    });

    console.log("Inserted ID:", result.insertedId);

    await client.close();
  } catch (error) {
    console.log(error);
  }
};

insertData();