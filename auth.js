const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ message: "Missing token" });

  const token = h.split(" ")[1];
  try {
    req.user = jwt.verify(token, "MY_SECRET_KEY");
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};
