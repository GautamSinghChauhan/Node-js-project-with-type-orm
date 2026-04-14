const express = require("express");
const router = express.Router();
const PostController = require("./post.controller");
const { authenticate } = require("../../middlewares/auth.middleware");
const { authorizeRoles } = require("../../middlewares/role.middleware");

// PUBLIC — login ke bina bhi posts dekh sakte hain
router.get("/", PostController.getAllPosts);
router.get("/:id", PostController.getPostById);

// ADMIN ONLY — sirf admin post bana sakta hai
router.post("/", authenticate, authorizeRoles("admin"), PostController.createPost);

// AUTHENTICATED — apni post update kar sakte hain (service mein ownership check hai)
router.put("/:id", authenticate, PostController.updatePost);

// AUTHENTICATED — apni post ya admin kisi ki bhi
router.delete("/:id", authenticate, PostController.deletePost);

module.exports = router;