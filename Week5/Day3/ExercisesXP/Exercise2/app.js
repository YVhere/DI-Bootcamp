const express = require("express");

// Import the router module
const todosRouter = require("./routes/todos.js");

const app = express();
const PORT = 3000;

app.use(express.json());

// Mount the router under /todos
app.use("/todos", todosRouter);

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});