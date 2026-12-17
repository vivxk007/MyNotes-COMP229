
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const User = require("./models/User");
const Note = require("./models/Note");
const userRoutes = require("./routes/userRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

// Allow the frontend to communicate with our backend
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));

// Allow Express to read JSON data sent by users
app.use(express.json());

// Simple route to check if our server works
app.get("/", (req, res) => {
  res.json({ message: "Welcome to MyNotes API" });
});

const PORT = process.env.PORT || 5000;

app.use("/api/users", userRoutes);
app.use("/api/notes", noteRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  if (error.code === 11000) {
    return res.status(409).json({ message: "Email already in use" });
  }

  if (error.status === 400 || error.name === "ValidationError") {
    return res.status(400).json({ message: "Invalid request data" });
  }

  if (error.status === 413) {
    return res.status(413).json({ message: "Request body is too large" });
  }

  console.error(error.name);
  res.status(500).json({ message: "Something went wrong" });
});

async function startServer() {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET?.trim()) {
    throw new Error("Set MONGODB_URI and JWT_SECRET in server/.env");
  }

  await connectDB();
  // Wait for the collection indexes, including the unique email index.
  await Promise.all([User.init(), Note.init()]);

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  }).on("error", (error) => {
    console.error(`Could not listen on port ${PORT} (${error.code})`);
    process.exit(1);
  });
}

startServer().catch((error) => {
  console.error("Could not start MyNotes:", error.name);
  process.exit(1);
});
