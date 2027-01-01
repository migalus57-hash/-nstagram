const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.set("trust proxy", 1);

console.log("SERVER STARTED");

// Log every incoming request
app.use((req, res, next) => {
  console.log("NEW REQUEST");
  console.log("TIME:", new Date().toISOString());
  console.log("IP:", req.ip);
  console.log("PAGE:", req.path);
  next();
});

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log("Listening on port:", PORT);
});
