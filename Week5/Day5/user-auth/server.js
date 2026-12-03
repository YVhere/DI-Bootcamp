const express = require("express");
const usersRouter = require("./routes/users.js");

const app = express();
const PORT = 3000;

app.use(express.json());
// Serve register.html and login.html from the public folder
app.use(express.static("public"));

app.use("/", usersRouter);

// Error handling: invalid routes (404)
app.use((req, res) => {
    res.status(404).json({ message: "Route " + req.method + " " + req.url + " not found" });
});

// Error handling: broken JSON (400) and server errors (500)
app.use((err, req, res, next) => {
    console.error(err);
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON in the request body" });
    }
    res.status(500).json({ message: "Something went wrong on the server" });
});

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
    console.log("Register: http://localhost:" + PORT + "/register.html");
    console.log("Login: http://localhost:" + PORT + "/login.html");
});