const express = require("express");

// Import the router module
const router = require("./routes/index.js");

const app = express();
const PORT = 3000;

// Mount the router in the application
app.use("/", router);

// Start the server
app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});