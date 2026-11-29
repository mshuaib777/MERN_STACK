const { MongoClient } = require("mongodb");

const url =
  "mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(url);

const deleteData = async () => {
  try {
    await client.connect();

    const db = client.db("collegeDB");

    const collection = db.collection("students");

    const result = await collection.deleteOne({
      name: "Rahul"
    });

    console.log(result);

    await client.close();
  } catch (error) {
    console.log(error);
  }
};

deleteData();