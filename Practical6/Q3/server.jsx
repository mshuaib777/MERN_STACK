// d. Send a JSON Response from the Server
const express = require("express");

const app = express();

const PORT = 3000;

app.get("/student", (req, res) => {
    res.json({
        id: 101,
        name: "Aman",
        course: "MERN Stack",
        city: "Mahad"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});