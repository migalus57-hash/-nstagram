
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.set("trust proxy", 1);

// Serve files directly from repository root
app.use(express.static(__dirname));

// Live request logs
app.use((req, res, next) => {
  console.log("TIMESTAMP:", new Date().toISOString());
  console.log("IP:", req.ip);
  console.log("PAGE:", req.path);
  next();
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log("Web Service running on port " + PORT);
});
