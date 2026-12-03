const express = require("express");
const booksRoutes = require("./routes/booksRoutes.js");

const app = express();
const PORT = 5001;

app.use(express.json());

app.use("/api/books", booksRoutes);

// Error handling: invalid routes (404)
app.use((req, res) => {
    res.status(404).json({ message: "Route " + req.method + " " + req.url + " not found" });
});

// Error handling: server errors (500)
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Something went wrong on the server" });
});

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});