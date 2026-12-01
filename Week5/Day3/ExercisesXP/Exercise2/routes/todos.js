const express = require("express");
const router = express.Router();

// Sample in-memory database for storing to-do items
const todos = [];
let nextId = 1;

// Get all to-do items
router.get("/", (req, res) => {
    res.json(todos);
});

// Add a new to-do item
router.post("/", (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ message: "title is required" });
    }

    const newTodo = { id: nextId, title: title, completed: false };
    nextId = nextId + 1;
    todos.push(newTodo);

    res.status(201).json(newTodo);
});

// Update a to-do item by ID
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const todo = todos.find((t) => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: "To-do with id " + id + " not found" });
    }

    const { title, completed } = req.body;
    if (title !== undefined) todo.title = title;
    if (completed !== undefined) todo.completed = completed;

    res.json(todo);
});

// Delete a to-do item by ID
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = todos.findIndex((t) => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "To-do with id " + id + " not found" });
    }

    const deleted = todos.splice(index, 1);
    res.json({ message: "To-do deleted", todo: deleted[0] });
});

module.exports = router;