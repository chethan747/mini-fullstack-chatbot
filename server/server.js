const path = require("path");
const express = require("express");

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, "..", "public")));

const KB = [
  { key: "hello", answer: "Hey 👋 I’m your mini bot. Ask me about HTML, CSS, or JavaScript." },
  { key: "html", answer: "HTML = structure. Tags like <div>, <form>, <button>." },
  { key: "css", answer: "CSS = styling. Flexbox, colors, spacing." },
  { key: "javascript", answer: "JavaScript = logic. DOM, events, fetch(), async/await." },
  { key: "api", answer: "API lets frontend talk to backend. Here: POST /api/chat." }
];

const memory = [];

function getReply(message) {
  const text = message.toLowerCase();

  if (text.includes("summary")) {
    if (memory.length === 0) return "No chat history yet.";
    return memory.slice(-6).map(m => `${m.role}: ${m.text}`).join(" | ");
  }

  for (const item of KB) {
    if (text.includes(item.key)) return item.answer;
  }

  return `I heard: "${message}". Try: html, css, javascript, api, summary.`;
}

app.post("/api/chat", (req, res) => {
  const { message } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "message (string) is required" });
  }

  memory.push({ role: "user", text: message });
  const reply = getReply(message);
  memory.push({ role: "bot", text: reply });
  while (memory.length > 8) memory.shift();

  res.json({ reply });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));
