const express = require("express");
const roomRoutes = require("./routes/roomRoutes");
const controlRoutes = require("./routes/controlRoutes");

const app = express();

app.use((req, res, next) => {
  const requestOrigin = req.headers.origin;
  const configuredOrigins = [
    process.env.CLIENT_ORIGIN,
    "http://localhost:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
  ].filter(Boolean);

  if (!requestOrigin || configuredOrigins.includes(requestOrigin)) {
    res.header("Access-Control-Allow-Origin", requestOrigin || configuredOrigins[0]);
  }

  res.header("Vary", "Origin");
  res.header("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Room API is running",
  });
});

app.use("/api/rooms", roomRoutes);
app.use("/api/controls", controlRoutes);

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

module.exports = app;
