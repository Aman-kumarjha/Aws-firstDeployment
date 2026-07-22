const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Welcome to my first Node.js app deployed on AWS!",
  });
});

// About Route
app.get("/about", (req, res) => {
  res.json({
    developer: "Aman Jha",
    project: "AWS EC2 Deployment",
    technology: "Node.js + Express",
  });
});

// Health Check Route
app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    uptime: `${process.uptime().toFixed(2)} seconds`,
    timestamp: new Date().toISOString(),
  });
});

// Users Route
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Aman" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Priya" },
  ]);
});

// 404 Route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});