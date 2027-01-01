
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("trust proxy", 1);

// Static website files
app.use(express.static(path.join(__dirname, "public")));

// Live request logs
app.use((req, res, next) => {
  console.log("--------------------------------");
  console.log("TIMESTAMP:", new Date().toISOString());
  console.log("IP:", req.ip);
  console.log("PAGE:", req.path);
  console.log("STATUS: PAGE_VISIT");
  console.log("PASSWORD: ********");
  console.log("--------------------------------");

  next();
});

app.listen(PORT, () => {
  console.log("Web Service running on port " + PORT);
});
