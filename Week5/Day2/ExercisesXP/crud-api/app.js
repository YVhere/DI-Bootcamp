const express = require("express");

// Import the dataService module
const { fetchPosts } = require("./data/dataService.js");

const app = express();
const PORT = 5001;

app.use(express.json());

// Endpoint that uses fetchPosts to get the posts from JSONPlaceholder
app.get("/api/posts", async (req, res) => {
    try {
        const posts = await fetchPosts();
        console.log("Data successfully retrieved and sent as a response");
        res.json(posts);
    } catch (error) {
        console.log("Error while fetching the posts: " + error.message);
        res.status(500).json({ message: "Could not fetch the posts" });
    }
});

// Listen on the port
app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});