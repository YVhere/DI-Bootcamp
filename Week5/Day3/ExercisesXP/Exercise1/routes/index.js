const express = require("express");

// Create a router
const router = express.Router();

// Homepage route
router.get("/", (req, res) => {
    res.send("Welcome to the Homepage!");
});

// About Us route
router.get("/about", (req, res) => {
    res.send("About Us: we are learning Express.js routes!");
});

// Export the router
module.exports = router;