const bcrypt = require("bcryptjs");
const { AppDataSource } = require("../../config/database");
const { User } = require("../../entities/User");
const { generateToken } = require("../../utils/jwt");

// Service = Actual business logic yahan hoti hai
// Controller se request aati hai, service process karke result deta hai

// User register karna
const registerUser = async (name, email, password) => {
  const userRepo = AppDataSource.getRepository(User);

  // Check karo - kya email pehle se hai?
  const existing = await userRepo.findOne({ where: { email } });
  if (existing) {
    throw new Error("Yeh email already registered hai");
  }

  // Password hash karo - kabhi plain text password save mat karo
  // 10 = salt rounds (jitna zyada, utna secure aur slow)
  const hashedPassword = await bcrypt.hash(password, 10);

  // Naya user object banao
  const user = userRepo.create({
    name,
    email,
    password: hashedPassword,
    role: "user", // Default role
  });

  await userRepo.save(user); // Database mein save karo

  // Password wapas mat bhejo response mein
  const { password: _, ...safeUser } = user;
  return safeUser;
};

// User login
const loginUser = async (email, password) => {
  const userRepo = AppDataSource.getRepository(User);

  const user = await userRepo.findOne({ where: { email } });
  if (!user) {
    throw new Error("Email ya password galat hai");
  }

  // Entered password ko hashed password se compare karo
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Email ya password galat hai");
  }

  // JWT token banao — is mein user ka id, email, role store hoga
  const token = generateToken({ id: user.id, email: user.email, role: user.role });

  const { password: _, ...safeUser } = user;
  return { user: safeUser, token };
};

// Admin kisi user ka role change kare
const updateUserRole = async (userId, role) => {
  const userRepo = AppDataSource.getRepository(User);

  const user = await userRepo.findOne({ where: { id: userId } });
  if (!user) {
    throw new Error("User nahi mila");
  }

  user.role = role;
  await userRepo.save(user);

  const { password: _, ...safeUser } = user;
  return safeUser;
};

module.exports = { registerUser, loginUser, updateUserRole };