const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const dataDir = path.join(__dirname, "data");
const wishesFile = path.join(dataDir, "wishes.json");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(wishesFile)) fs.writeFileSync(wishesFile, "[]");
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/health", (_, res) => res.json({ ok: true, message: "Divya's birthday experience is ready ✨" }));
app.get("/api/wishes", (_, res) => {
  try { res.json(JSON.parse(fs.readFileSync(wishesFile, "utf8"))); }
  catch { res.status(500).json({ error: "Could not load wishes." }); }
});
app.post("/api/wishes", (req, res) => {
  const name = String(req.body.name || "").trim().slice(0, 32);
  const message = String(req.body.message || "").trim().slice(0, 280);
  if (!name || !message) return res.status(400).json({ error: "Please add your name and a message." });
  try {
    const wishes = JSON.parse(fs.readFileSync(wishesFile, "utf8"));
    const wish = { id: Date.now().toString(36), name, message, createdAt: new Date().toISOString() };
    wishes.unshift(wish);
    fs.writeFileSync(wishesFile, JSON.stringify(wishes.slice(0, 100), null, 2));
    res.status(201).json(wish);
  } catch { res.status(500).json({ error: "Could not save your wish. Please try again." }); }
});
app.get("*", (_, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`Divya's birthday experience running at http://localhost:${PORT}`));