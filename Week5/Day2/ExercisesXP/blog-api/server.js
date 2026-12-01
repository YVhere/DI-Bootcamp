const express = require("express");

const app = express();
const PORT = 3000;

// Lets Express read JSON from the request body (for POST and PUT)
app.use(express.json());

// Array that simulates a database
let data = [
    { id: 1, title: "My first post", content: "Hello, this is my first blog post!" },
    { id: 2, title: "Learning Node.js", content: "Node.js lets us run JavaScript on the server." },
    { id: 3, title: "Express is cool", content: "Express makes building APIs easy." }
];

// GET /posts - return all the blog posts
app.get("/posts", (req, res) => {
    res.json(data);
});

// GET /posts/:id - return one blog post by its id
app.get("/posts/:id", (req, res) => {
    const id = Number(req.params.id);
    const post = data.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post with id " + id + " not found" });
    }
    res.json(post);
});

// POST /posts - create a new blog post
app.post("/posts", (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ message: "title and content are required" });
    }

    const newPost = {
        id: data.length > 0 ? data[data.length - 1].id + 1 : 1,
        title: title,
        content: content
    };
    data.push(newPost);
    res.status(201).json(newPost);
});

// PUT /posts/:id - update an existing blog post
app.put("/posts/:id", (req, res) => {
    const id = Number(req.params.id);
    const post = data.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post with id " + id + " not found" });
    }

    const { title, content } = req.body;
    if (title) post.title = title;
    if (content) post.content = content;

    res.json(post);
});

// DELETE /posts/:id - delete a blog post
app.delete("/posts/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = data.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Post with id " + id + " not found" });
    }

    const deletedPost = data.splice(index, 1);
    res.json({ message: "Post deleted", post: deletedPost[0] });
});

// Error handling: invalid routes (404)
app.use((req, res) => {
    res.status(404).json({ message: "Route " + req.method + " " + req.url + " not found" });
});

// Error handling: server errors (500)
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Something went wrong on the server" });
});

// Start the server
app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});