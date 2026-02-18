const express = require('express');
const { initializeApp } = require("firebase/app");
const { getDatabase, ref, set } = require("firebase/database");

const app = express();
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
// This endpoint listens for POST requests at http://localhost:3000/save-data
app.post('/save-data', async (req, res) => {
  const myDataArray = req.body.data; // We expect { "data": ["item1", "item2"] }

  if (!Array.isArray(myDataArray)) {
    return res.status(400).json({ error: "Please provide an array under the 'data' key." });
  }

  try {
    await set(ref(db, 'test_path'), myDataArray);
    res.status(200).json({ message: "✅ Data successfully saved to Firebase!" });
  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ error: "Failed to save data to Firebase." });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});