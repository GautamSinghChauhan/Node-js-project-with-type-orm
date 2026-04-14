const { verifyToken } = require("../utils/jwt");

// Middleware = Ek function jo request aur response ke beech mein chalta hai
// Yahan check karte hain — kya user ne valid JWT token bheja hai?

const authenticate = (req, res, next) => {
  // Token Authorization header mein aata hai: "Bearer <token>"
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token nahi mila. Login karo pehle." });
  }

  // "Bearer xyz123" → "xyz123" nikalo
  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    // Decoded user data (id, email, role) ko req.user mein daaldo
    // Taaki agle controller mein req.user se access kar sakein
    req.user = decoded;
    next(); // Aage bado
  } catch (err) {
    return res.status(401).json({ message: "Token invalid ya expire ho gaya" });
  }
};

module.exports = { authenticate };