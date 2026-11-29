const { MongoClient } = require("mongodb");

const url =
  "mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(url);

const connectDB = async () => {
  try {
    await client.connect();

    console.log("Connected to MongoDB Atlas");

    const db = client.db("collegeDB");

    const collection = db.collection("students");

    console.log("Database:", db.databaseName);
    console.log("Collection:", collection.collectionName);

    await client.close();
  } catch (error) {
    console.log(error);
  }
};

connectDB();