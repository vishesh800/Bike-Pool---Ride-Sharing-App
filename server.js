import express from "express";
import db from "./db.js";

const app = express();
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("Backend working!");
});

// fetch rides
app.get("/rides", (req, res) => {
  db.query("SELECT * FROM rides", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
