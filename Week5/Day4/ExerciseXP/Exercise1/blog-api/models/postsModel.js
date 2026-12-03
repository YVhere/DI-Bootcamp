const db = require("../config/db.js");

function getAllPosts() {
    return db("posts").select("*").orderBy("id");
}

function getPostById(id) {
    return db("posts").where({ id: id }).first();
}

function createPost(post) {
    return db("posts").insert(post).returning("*");
}

function updatePost(id, post) {
    return db("posts").where({ id: id }).update(post).returning("*");
}

function deletePost(id) {
    return db("posts").where({ id: id }).del().returning("*");
}

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };