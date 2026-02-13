// Database initialization script
// This ensures database and tables are created before server starts

import mysql from "mysql2";

const DB_CONFIG = {
  host: "localhost",
  user: "root",
  password: "1234",
  database: "bikepool"
};

console.log("🔄 Initializing database...");

const adminConnection = mysql.createConnection({
  host: DB_CONFIG.host,
  user: DB_CONFIG.user,
  password: DB_CONFIG.password,
  multipleStatements: true
});

adminConnection.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Error:", err.message);
    console.log("\n⚠️  Please check:");
    console.log("   1. MySQL server is running");
    console.log("   2. Username and password are correct");
    process.exit(1);
  }

  console.log("✅ Connected to MySQL server");

  const initSQL = `
    CREATE DATABASE IF NOT EXISTS ${DB_CONFIG.database};
    USE ${DB_CONFIG.database};
    
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    
    CREATE TABLE IF NOT EXISTS rides (
      id INT AUTO_INCREMENT PRIMARY KEY,
      start_location VARCHAR(255) NOT NULL,
      destination VARCHAR(255) NOT NULL,
      date DATE NOT NULL,
      time TIME NOT NULL,
      available_spots INT NOT NULL,
      created_by INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;

  adminConnection.query(initSQL, (err) => {
    if (err) {
      console.error("❌ Error initializing database:", err.message);
      adminConnection.end();
      process.exit(1);
    }

    console.log(`✅ Database '${DB_CONFIG.database}' initialized`);
    console.log("✅ Users table ready");
    console.log("✅ Rides table ready");
    adminConnection.end();
    console.log("✅ Database initialization complete!\n");
    process.exit(0);
  });
});

