const postsModel = require("../models/postsModel.js");

async function getAllPosts(req, res, next) {
    try {
        const posts = await postsModel.getAllPosts();
        res.json(posts);
    } catch (error) {
        next(error);
    }
}

async function getPostById(req, res, next) {
    try {
        const post = await postsModel.getPostById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.json(post);
    } catch (error) {
        next(error);
    }
}

async function createPost(req, res, next) {
    try {
        const { title, content } = req.body;
        if (!title || !content) {
            return res.status(400).json({ message: "title and content are required" });
        }
        const newPost = await postsModel.createPost({ title: title, content: content });
        res.status(201).json(newPost[0]);
    } catch (error) {
        next(error);
    }
}

async function updatePost(req, res, next) {
    try {
        const { title, content } = req.body;
        const updated = await postsModel.updatePost(req.params.id, { title: title, content: content });
        if (updated.length === 0) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.json(updated[0]);
    } catch (error) {
        next(error);
    }
}

async function deletePost(req, res, next) {
    try {
        const deleted = await postsModel.deletePost(req.params.id);
        if (deleted.length === 0) {
            return res.status(404).json({ message: "Post not found" });
        }
        res.json({ message: "Post deleted", post: deleted[0] });
    } catch (error) {
        next(error);
    }
}

module.exports = { getAllPosts, getPostById, createPost, updatePost, deletePost };