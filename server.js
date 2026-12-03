
require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json({ limit: "50kb" }));
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "Clé API non configurée." });
    }

    const messages = req.body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Message invalide." });
    }

    const history = messages.slice(-20).map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 4000)
    }));

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.5",
        instructions: "Tu es AURA, une intelligence artificielle appelée David le Roi de l'IA. Tu réponds en français, avec intelligence, respect, clarté et précision. Tu aides les utilisateurs dans leurs questions et leurs projets.",
        input: history
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data);
      return res.status(502).json({
        error: "Le service IA rencontre un problème."
      });
    }

    const answer = (data.output || [])
      .filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

    res.json({ answer: answer || "Je n'ai pas pu générer de réponse." });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur du serveur." });
  }
});

app.listen(3000, "0.0.0.0", () => {
  console.log("AURA est lancé sur http://localhost:3000");
});

