// server.js
// Entry point for the Express server + REST API

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const Post = require('./models/Post');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// ---------------------------------------------------
// 1. Connect to MongoDB using mongoose.connect()
// ---------------------------------------------------
const MONGO_URL = process.env.MONGO_URL;

mongoose.connect(MONGO_URL)
    .then(() => console.log('MongoDB connected successfully'))
    .catch((err) => console.log('MongoDB connection error:', err));

// ---------------------------------------------------
// 2. GET /getPosts -> fetch all posts from the database
// ---------------------------------------------------
app.get('/getPosts', async (req, res) => {
    try {
        const posts = await Post.find(); // find() returns all documents
        res.status(200).json(posts);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching posts', error: err.message });
    }
});

// ---------------------------------------------------
// 3. POST /addPosts -> add a new post to the database
// ---------------------------------------------------
app.post('/addPosts', async (req, res) => {
    try {
        const { title, content } = req.body;

        const newPost = new Post({ title, content });

        // save() persists the document to MongoDB
        const savedPost = await newPost.save();

        res.status(201).json({ message: 'Post added successfully', post: savedPost });
    } catch (err) {
        res.status(500).json({ message: 'Error adding post', error: err.message });
    }
});

// ---------------------------------------------------
// 4. DELETE /delPosts -> delete a post using its id
//    id is passed in the request body: { "id": "..." }
// ---------------------------------------------------
app.delete('/delPosts', async (req, res) => {
    try {
        const { id } = req.body;

        // findByIdAndDelete() removes the document matching the given id
        const deletedPost = await Post.findByIdAndDelete(id);

        if (!deletedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json({ message: 'Post deleted successfully', post: deletedPost });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting post', error: err.message });
    }
});

// ---------------------------------------------------
// 5. PATCH /post/:id -> update a particular post by id
// ---------------------------------------------------
app.patch('/post/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;

        const updatedPost = await Post.findByIdAndUpdate(
            id,
            { title, content },
            { new: true }
        );

        if (!updatedPost) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.status(200).json({ message: 'Post updated successfully', post: updatedPost });
    } catch (err) {
        res.status(500).json({ message: 'Error updating post', error: err.message });
    }
});

// ---------------------------------------------------
// Start the server
// ---------------------------------------------------
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});