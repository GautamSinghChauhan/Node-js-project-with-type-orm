const PostService = require("./post.service");

const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title aur content are required" });
    }
    // req.user.id auth middleware se aata hai
    const post = await PostService.createPost(title, content, req.user.id);
    return res.status(201).json({ message: "Post created", post });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await PostService.getAllPosts();
    return res.status(200).json({ posts });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const getPostById = async (req, res) => {
  try {
    // req.params.id string hota hai, Number() se number banao
    const post = await PostService.getPostById(Number(req.params.id));
    return res.status(200).json({ post });
  } catch (err) {
    return res.status(404).json({ message: err.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const post = await PostService.updatePost(
      Number(req.params.id),
      req.body,
      req.user.id
    );
    return res.status(200).json({ message: "Post updated", post });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const result = await PostService.deletePost(
      Number(req.params.id),
      req.user.id,
      req.user.role
    );
    return res.status(200).json(result);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

module.exports = { createPost, getAllPosts, getPostById, updatePost, deletePost };