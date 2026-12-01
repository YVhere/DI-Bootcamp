const express = require("express");

const app = express();
const PORT = 5001;

// Middleware to parse JSON body content
app.use(express.json());

// Basic data array with a few books
const books = [
    { id: 1, title: "Harry Potter", author: "J.K. Rowling", publishedYear: 1997 },
    { id: 2, title: "1984", author: "George Orwell", publishedYear: 1949 },
    { id: 3, title: "The Little Prince", author: "Antoine de Saint-Exupery", publishedYear: 1943 }
];

// Read all: GET /api/books
app.get("/api/books", (req, res) => {
    res.json(books);
});

// Read one: GET /api/books/:bookId
app.get("/api/books/:bookId", (req, res) => {
    const bookId = Number(req.params.bookId);
    const book = books.find((b) => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
});

// Create: POST /api/books
app.post("/api/books", (req, res) => {
    const { title, author, publishedYear } = req.body;

    const newBook = {
        id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
        title: title,
        author: author,
        publishedYear: publishedYear
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

// Listen on port 5000
app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});