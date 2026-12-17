const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

async function requireAuth(req, res, next) {
  const authorization = req.get("Authorization") || "";
  const match = authorization.match(/^Bearer (\S+)$/i);

  if (!match) {
    return res.status(401).json({ message: "A Bearer token is required" });
  }

  let payload;
  try {
    payload = jwt.verify(match[1], process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  if (!mongoose.isObjectIdOrHexString(payload.sub)) {
    return res.status(401).json({ message: "Invalid token" });
  }

  // Check that the account still exists before accepting its token.
  req.user = await User.findById(payload.sub);
  if (!req.user) {
    return res.status(401).json({ message: "Account no longer exists" });
  }

  next();
}

module.exports = requireAuth;
