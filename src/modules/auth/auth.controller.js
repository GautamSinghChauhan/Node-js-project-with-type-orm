const AuthService = require("./auth.service");

// Controller = HTTP request aata hai, validate karo, service ko bhejo, response bhejo
// Controller mein business logic NAHI hoti

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email aur password are required" });
    }

    const user = await AuthService.registerUser(name, email, password);
    return res.status(201).json({ message: "Registration successful", user });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email aur password required" });
    }

    const result = await AuthService.loginUser(email, password);
    return res.status(200).json({ message: "Login successful", ...result });
  } catch (err) {
    return res.status(401).json({ message: err.message });
  }
};

// Admin kisi ko admin/user bana sake
const changeUserRole = async (req, res) => {
  try {
    const { userId, role } = req.body;

    if (!userId || !role) {
      return res.status(400).json({ message: "userId aur role both required" });
    }

    if (!["admin", "user"].includes(role)) {
      return res.status(400).json({ message: "Role will be either admin or user" });
    }

    const user = await AuthService.updateUserRole(userId, role);
    return res.status(200).json({ message: "Role updated ", user });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

module.exports = { register, login, changeUserRole };