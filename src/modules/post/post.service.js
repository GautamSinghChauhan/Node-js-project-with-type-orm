const { AppDataSource } = require("../../config/database");
const { Post } = require("../../entities/Post");
const { User } = require("../../entities/User");

// Naya post banana — sirf admin kar sakta hai (route level par control hai)
const createPost = async (title, content, userId) => {
  const postRepo = AppDataSource.getRepository(Post);
  const userRepo = AppDataSource.getRepository(User);

  // Author dhundo
  const author = await userRepo.findOne({ where: { id: userId } });
  if (!author) throw new Error("User nahi mila");

  const post = postRepo.create({ title, content, author });
  return await postRepo.save(post);
};

// Saare posts lao — latest pehle
const getAllPosts = async () => {
  const postRepo = AppDataSource.getRepository(Post);
  return await postRepo.find({ order: { createdAt: "DESC" } });
};

// Ek post lao ID se
const getPostById = async (id) => {
  const postRepo = AppDataSource.getRepository(Post);
  const post = await postRepo.findOne({ where: { id } });
  if (!post) throw new Error("Post nahi mili");
  return post;
};

// Post update karo — sirf apni post update kar sakte ho
const updatePost = async (id, data, userId) => {
  const postRepo = AppDataSource.getRepository(Post);
  const post = await postRepo.findOne({ where: { id } });
  if (!post) throw new Error("Post nahi mili");

  // Check karo — ye post is user ki hai?
  if (post.author.id !== userId) {
    throw new Error("Tum sirf apni post update kar sakte ho");
  }

  Object.assign(post, data); // Purane data par naya data overwrite karo
  return await postRepo.save(post);
};

// Post delete karo — apni post ya admin koi bhi
const deletePost = async (id, userId, userRole) => {
  const postRepo = AppDataSource.getRepository(Post);
  const post = await postRepo.findOne({ where: { id } });
  if (!post) throw new Error("Post nahi mili");

  // Admin koi bhi post delete kar sakta hai, user sirf apni
  if (post.author.id !== userId && userRole !== "admin") {
    throw new Error("Yeh post delete karne ki permission nahi hai");
  }

  await postRepo.remove(post);
  return { message: "Post delete ho gayi" };
};

module.exports = { createPost, getAllPosts, getPostById, updatePost, deletePost };