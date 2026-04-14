// Yeh middleware check karta hai — kya logged-in user ka role sahi hai?
// authenticate middleware ke BAAD use karte hain (pehle token verify hona chahiye)

const authorizeRoles = (...roles) => {
  // ...roles = ["admin"] ya ["admin", "user"] — jo bhi pass karo
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required role: ${roles.join(" or ")}`,
      });
    }
    next(); // Role sahi hai, aage bado
  };
};

module.exports = { authorizeRoles };