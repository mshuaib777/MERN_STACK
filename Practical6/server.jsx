const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("<h1>Welcome to Express.js</h1>");
});

app.get("/about", (req, res) => {
    res.send("<h2>About Page</h2>");
});

app.get("/contact", (req, res) => {
    res.send("<h2>Contact Page</h2>");
});

app.get("/student", (req, res) => {
    res.json({
        id: 101,
        name: "Aman",
        course: "MERN Stack",
        city: "Mahad"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});