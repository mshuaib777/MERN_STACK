const { MongoClient } = require("mongodb");

const url =
  "mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(url);

const connectDB = async () => {
  await client.connect();
  return client.db("collegeDB");
};

module.exports = connectDB;