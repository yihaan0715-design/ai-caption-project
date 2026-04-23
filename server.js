const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.post('/generate', (req, res) => {
  const { mood, scene, tone } = req.body;

  const responses = [
    `✨ ${mood} vibes at ${scene} 🌙 Feeling ${tone} today 💕`,
    `Just a ${tone} moment at ${scene} 🫶 ${mood} energy all day ✨`,
    `${scene} + ${mood} mood = perfect combo 🥂 keeping it ${tone}`,
    `Living for this ${mood} moment at ${scene} 💫 so ${tone} right now`,
    `${tone} little moments in ${scene} 🌸 ${mood} but make it aesthetic`,
    `A ${tone} kind of day at ${scene} 🤍 totally in my ${mood} era`,
    `${mood} heart, ${tone} soul, and a perfect moment at ${scene} ✨`
  ];

  const random = responses[Math.floor(Math.random() * responses.length)];

  res.json({
    result: random
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});