const express = require("express");
const tasksRouter = require("./routes/tasks.js");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/tasks", tasksRouter);

// Error handling: invalid routes (404)
app.use((req, res) => {
    res.status(404).json({ message: "Route " + req.method + " " + req.url + " not found" });
});

// Error handling: server errors (500), e.g. file read/write problems or broken JSON in the body
app.use((err, req, res, next) => {
    console.error(err);
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON in the request body" });
    }
    res.status(500).json({ message: "Something went wrong on the server" });
});

app.listen(PORT, () => {
    console.log("Task API is running on http://localhost:" + PORT);
});