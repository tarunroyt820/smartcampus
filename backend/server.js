// backend/server.js
const express = require("express");
const cors = require("cors");
const path = require("path");

const { validateUser } = require("./auth");
// const { nodes, coords, colors, dijkstra } = require("./graph"); // REMOVED: Frontend handles graph logic now

const app = express();
app.use(cors());
app.use(express.json());

// ------------------------------
// LOGIN API
// ------------------------------
app.post("/login", (req, res) => {
  const { regno } = req.body;

  if (validateUser(regno)) {
    res.json({ success: true, message: "Login successful" });
  } else {
    res.json({ success: false, message: "Invalid Registration Number" });
  }
});

// ------------------------------
// DEPRECATED: GET ALL LOCATIONS
// ------------------------------
app.get("/locations", (req, res) => {
  res.json({ message: "Graph logic moved to frontend." });
});


// ------------------------------
// DEPRECATED: DIJKSTRA ROUTE API
// ------------------------------
app.post("/route", (req, res) => {
  res.json({ message: "Graph logic moved to frontend." });
});

// ------------------------------
// SERVE FRONTEND STATIC FILES
// ------------------------------
const frontendPath = path.join(__dirname, "..", "frontend-react", "dist");
app.use(express.static(frontendPath));

// ------------------------------
// ROOT PAGE SERVES index.html
// ------------------------------
// ROOT PAGE SERVES index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// SAFE middleware to serve index.html for non-API GET requests (avoids path-to-regexp issues)
app.use((req, res, next) => {
  // Only intercept GET requests
  if (req.method !== "GET") return next();

  // Keep API endpoints intact
  const apiPrefixes = ["/login", "/locations", "/route"];
  if (apiPrefixes.some(prefix => req.path.startsWith(prefix))) {
    return next(); // let the API route handlers (or 404) handle it
  }

  // If it's a request for a static file (has a file extension), let express.static handle it
  if (req.path.includes(".") && req.path.split("/").pop().includes(".")) {
    return next();
  }

  // Otherwise serve frontend index (SPA entry)
  res.sendFile(path.join(frontendPath, "index.html"));
});
// ------------------------------
// START SERVER
// ------------------------------
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Smart Campus Backend running on http://localhost:${PORT}`);
});
