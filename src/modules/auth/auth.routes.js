const express = require("express");
const router = express.Router();
const AuthController = require("./auth.controller");
const { authenticate } = require("../../middlewares/auth.middleware");
const { authorizeRoles } = require("../../middlewares/role.middleware");

// Public routes — koi bhi access kar sakta hai
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

// Protected route — sirf logged-in ADMIN hi role change kar sakta hai
// authenticate pehle chalta hai (token check), phir authorizeRoles (role check)
router.patch(
  "/change-role",
  authenticate,
  authorizeRoles("admin"),
  AuthController.changeUserRole
);

module.exports = router;