const express = require("express");

// Import the router module
const booksRouter = require("./routes/books.js");

const app = express();
const PORT = 3000;

app.use(express.json());

// Mount the router under /books
app.use("/books", booksRouter);

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});