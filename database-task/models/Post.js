// models/Post.js
// Defines the Mongoose Schema and Model for a "Post"

const mongoose = require('mongoose');

// Schema: each post has a title and content, both strings
const postSchema = new mongoose.Schema({
    title: String,
    content: String
});

// Create a model named "Post" from the schema
// Mongoose will create/use a collection called "posts" in MongoDB
const Post = mongoose.model('Post', postSchema);

module.exports = Post;