const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Note = require("../models/Note");

function publicProfile(user) {
  return { id: user.id, name: user.name, email: user.email };
}

function authResponse(user) {
  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
  return { user: publicProfile(user), token };
}

function profileError({ name, email, password }, partial = false) {
  if ((!partial || name !== undefined) && (typeof name !== "string" || !name.trim())) {
    return "Name is required";
  }

  if ((!partial || email !== undefined) &&
      (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) {
    return "A valid email is required";
  }

  // bcrypt only uses the first 72 bytes of a password.
  if ((!partial || password !== undefined) &&
      (typeof password !== "string" || password.trim().length < 8 ||
        Buffer.byteLength(password, "utf8") > 72)) {
    return "Password must have at least 8 characters after trimming and at most 72 bytes";
  }

  if (partial && name === undefined && email === undefined && password === undefined) {
    return "Provide a name, email or password to update";
  }
}

async function register(req, res) {
  const fields = req.body || {};
  const error = profileError(fields);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const { name, email, password } = fields;
  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashedPassword });
  res.status(201).json(authResponse(user));
}

async function login(req, res) {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || !email.trim() ||
      typeof password !== "string" || !password || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ message: "A valid email and password are required" });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json(authResponse(user));
}

function getProfile(req, res) {
  res.json(publicProfile(req.user));
}

async function updateProfile(req, res) {
  const fields = req.body || {};
  const error = profileError(fields, true);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const { name, email, password } = fields;
  if (name !== undefined) req.user.name = name;
  if (email !== undefined) req.user.email = email;
  if (password !== undefined) req.user.password = await bcrypt.hash(password, 12);

  await req.user.save();
  res.json(publicProfile(req.user));
}

async function deleteProfile(req, res) {
  await Note.deleteMany({ owner: req.user.id });
  await req.user.deleteOne();
  res.status(204).end();
}

module.exports = { register, login, getProfile, updateProfile, deleteProfile };
