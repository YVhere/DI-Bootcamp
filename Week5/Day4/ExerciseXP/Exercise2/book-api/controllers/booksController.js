const booksModel = require("../models/booksModel.js");

// Read all
async function getAllBooks(req, res, next) {
    try {
        const books = await booksModel.getAllBooks();
        res.json(books);
    } catch (error) {
        next(error);
    }
}

// Read one
async function getBookById(req, res, next) {
    try {
        const book = await booksModel.getBookById(req.params.bookId);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json(book);
    } catch (error) {
        next(error);
    }
}

// Create
async function createBook(req, res, next) {
    try {
        const { title, author, publishedYear } = req.body;
        if (!title || !author) {
            return res.status(400).json({ message: "title and author are required" });
        }
        const newBook = await booksModel.createBook({
            title: title,
            author: author,
            publishedYear: publishedYear
        });
        res.status(201).json(newBook[0]);
    } catch (error) {
        next(error);
    }
}

module.exports = { getAllBooks, getBookById, createBook };