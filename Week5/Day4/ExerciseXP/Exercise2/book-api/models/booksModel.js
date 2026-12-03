const db = require("../config/db.js");

function getAllBooks() {
    return db("books").select("*").orderBy("id");
}

function getBookById(id) {
    return db("books").where({ id: id }).first();
}

function createBook(book) {
    return db("books").insert(book).returning("*");
}

module.exports = { getAllBooks, getBookById, createBook };