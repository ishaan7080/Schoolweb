import express from "express";
import cors from "cors";
import db from "./db.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

(async () => {
  await db.query(`
    CREATE TABLE IF NOT EXISTS schools (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      address TEXT,
      city VARCHAR(100),
      state VARCHAR(100),
      contact VARCHAR(50),
      image TEXT,
      email_id VARCHAR(255)
    )
  `);
})();

// POST route to add a new school
app.post("/api/addSchool", async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id, image } = req.body;

    if (!name || !address || !city || !state || !contact || !email_id || !image) {
      return res.status(400).json({ error: "All fields are required including image URL" });
    }

    await db.query(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, image, email_id]
    );

    res.json({ message: "✅ School added successfully with image URL!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error adding school" });
  }
});

// GET route to fetch all schools
app.get("/api/getSchools", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM schools");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching schools" });
  }
});

app.listen(process.env.PORT || 5000, () =>
  console.log(`✅ Server running on port ${process.env.PORT || 5000}`)
);
