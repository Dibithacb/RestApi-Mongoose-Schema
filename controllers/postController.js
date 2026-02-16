const Post = require("../models/postSchema");

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json({
      success: true,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching posts",
      error: error.message,
    });
  }
};

const getPostById = async (req, res) => {
  try {
    const postId = req.params?.id;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }
    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid Post ID",
      error: error.message,
    });
  }
};

const addPosts = async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json({ post: post, message: "Post created" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const postId = req.params?.id;

    const updatedPost = await Post.findByIdAndUpdate(postId, req.body, {
          new:true,
          runValidators:true 
    });
    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }
    res.status(200).json({
      success: true,
      data: updatedPost,
      message:"Post updated successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update post",
      error: error.message,
    });
  }
};


//Delete post
const deletePost = async (req, res) => {
  try {
    const postId = req.params?.id;

    const deletedPost = await Post.findByIdAndDelete(postId);
    if (!deletedPost) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }
    res.status(200).json({
      success: true,
      data: deletedPost,
      message:"Post deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to delete post",
      error: error.message,
    });
  }
};

module.exports = { getPosts, addPosts, getPostById,updatePost,deletePost };
