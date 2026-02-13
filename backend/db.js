import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "bikepool",
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Error:", err.message);
    throw err;
  }
  console.log("✅ MySQL Connected!");
});

export default db;
