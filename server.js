
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.set("trust proxy", 1);
app.use(express.urlencoded({ extended: false }));

// Login event logs
app.post("/login", (req, res) => {
  const username = String(req.body.username || "").slice(0, 100);

  console.log("TIMESTAMP:", new Date().toISOString());
  console.log("IP:", req.ip);
  console.log("USERNAME:", username);
  console.log("PASSWORD: ********");
  console.log("EVENT: LOGIN_ATTEMPT");

  res.redirect("/");
});

// Serve files from repository root
app.use(express.static(__dirname, {
  index: false,
  dotfiles: "deny"
}));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log("Web Service running on port " + PORT);
});
