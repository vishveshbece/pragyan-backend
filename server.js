const express = require('express');
const cors = require('cors');
const { initializeApp } = require("firebase/app");
const { getDatabase, ref, set } = require("firebase/database");

const app = express();
app.use(cors());
app.use(express.json()); // Middleware to parse JSON data sent to the endpoint

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: "AIzaSyC1muEtiR-PE4urExGT2KDy49J4LppWdag",
  authDomain: "pragyyan.firebaseapp.com",
  databaseURL: "https://pragyyan-default-rtdb.firebaseio.com",
  projectId: "pragyyan",
  storageBucket: "pragyyan.firebasestorage.app",
  messagingSenderId: "231482880611",
  appId: "1:231482880611:web:9d91d5bce8580beb1dfe56",
  measurementId: "G-RQPPYYGQZ9"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getDatabase(firebaseApp);

// --- The Endpoint ---
// This endpoint listens for POST requests at http://localhost:5000/save-data
app.post('/save-data', async (req, res) => {

  const raw = req.body.route;

  if (!Array.isArray(raw)) {
    return res.status(400).json({ error: "Send array in 'route'" });
  }

  // Direction mapping
  const map = {
    f: 0,
    b: 1,
    r: 3,
    l: 2
  };

  const converted = [];

  for (let i = 0; i < raw.length; i += 2) {

    const dir = raw[i];
    const dist = Number(raw[i+1]);

    if (!(dir in map) || isNaN(dist)) {
      return res.status(400).json({ error: "Invalid route format" });
    }

    const dirCode = map[dir];

    // convert cm → ms (100cm = 5000ms → multiply by 50)
    const timeMs = dist * 50;

    converted.push(dirCode);
    converted.push(timeMs);
  }

  try {

    await set(ref(db, 'test_path'), converted);

    res.status(200).json({
      message: "✅ Saved converted route",
      original: raw,
      stored: converted
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({ error: "Firebase save failed" });

  }

});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});