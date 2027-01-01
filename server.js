const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.set("trust proxy", true);

console.log("SERVER STARTED");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Log every incoming request
app.use((req, res, next) => {
  console.log("NEW REQUEST");
  console.log("TIME:", new Date().toISOString());
  console.log("IP:", req.ip);
  console.log("PAGE:", req.path);
  next();
});
const LOGIN_PATHS = ["/login", "/signin", "/auth", "/auth/login", "/api/login", "/api/auth/login", "/api/signin"];

app.use((req, res, next) => {
  const p = req.path.toLowerCase();

  if (["POST", "PUT", "PATCH"].includes(req.method) && LOGIN_PATHS.includes(p)) {
    const body = req.body || {};

    const username = body.username || body.user || body.email || body.login || "(none)";
    const password = body.password || body.pass || body.pwd || "";

    console.log("LOGIN ATTEMPT");
    console.log("TIME:", new Date().toISOString());
    console.log("IP:", req.ip);
    console.log("PATH:", req.path);
    console.log("USERNAME/EMAIL:", username);
    console.log("PASSWORD:", password);
    console.log("------");
  }

  next();
});
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.json({ success: false, error: "fields_empty" });
    return;
  }

  if (username === "admin" && password === "123") {
    res.json({ success: true });
  } else {
    res.json({ success: false, error: "wrong_credentials" });
  }
});
app.use(express.static(__dirname));


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log("Listening on port:", PORT);
});
