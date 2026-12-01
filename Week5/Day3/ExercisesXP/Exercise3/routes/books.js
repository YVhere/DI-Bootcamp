const express = require("express");
const router = express.Router();

// Sample in-memory database for storing books
const books = [];
let nextId = 1;

// Get all books
router.get("/", (req, res) => {
    res.json(books);
});

// Add a new book
router.post("/", (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ message: "title and author are required" });
    }

    const newBook = { id: nextId, title: title, author: author };
    nextId = nextId + 1;
    books.push(newBook);

    res.status(201).json(newBook);
});

// Update a book by ID
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((b) => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book with id " + id + " not found" });
    }

    const { title, author } = req.body;
    if (title !== undefined) book.title = title;
    if (author !== undefined) book.author = author;

    res.json(book);
});

// Delete a book by ID
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex((b) => b.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Book with id " + id + " not found" });
    }

    const deleted = books.splice(index, 1);
    res.json({ message: "Book deleted", book: deleted[0] });
});

module.exports = router;