import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration — can be overridden via Railway environment variables
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbzKVkH52JM9Ro4_ilxEI1pLv84cqx3iI8z4L5DwfXySsqU7lUkX98PBWPrwCrt5xlFF/exec";
const TOKEN = process.env.TOKEN || "1234567890";

app.get("/", (_req, res) => {
  res.type("text/plain").send("OK. Use /create?name=<your-sheet-name>");
});

app.get("/create", async (req, res) => {
  try {
    const name = req.query.name;
    if (!name) return res.status(400).json({ ok: false, error: "Missing name" });

    const target = `${GOOGLE_SCRIPT_URL}?name=${encodeURIComponent(name)}&token=${encodeURIComponent(TOKEN)}`;
    const response = await fetch(target);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ ok: false, error: String(err) });
  }
});

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));