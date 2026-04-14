const jwt = require("jsonwebtoken");

// Token banana — login ke baad user ko dete hain
const generateToken = (payload) => {
  // payload = { id, email, role } — ye data token ke andar encode hoga
  // JWT_SECRET = ek secret key jisse token sign hota hai (koi guess na kar sake)
  // expiresIn = 7d mane 7 din baad token expire ho jayega
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

// Token verify karna — har protected route par check karte hain
const verifyToken = (token) => {
  // Agar token valid hai toh decoded data return karega
  // Agar invalid ya expire hua toh error throw karega
  return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = { generateToken, verifyToken };