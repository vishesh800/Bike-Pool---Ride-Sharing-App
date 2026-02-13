import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const SECRET_KEY = "your_secret_key_bikepool_2025"; // store this securely!

// In-memory user store (works perfectly without database)
const users = [];

// Test endpoint
app.get('/', (req, res) => {
    res.json({ message: "Backend working! Authentication server ready." });
});

// Register endpoint
app.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({ error: "Username and password are required" });
        }

        // Check if user already exists
        const existingUser = users.find(u => u.username === username);
        if (existingUser) {
            return res.status(400).json({ error: "Username already exists" });
        }

        // Hash password and store user
        const hashed = await bcrypt.hash(password, 10);
        const newUser = { 
            id: users.length + 1,
            username: username, 
            password: hashed 
        };
        users.push(newUser);
        
        console.log(`✅ User registered: ${username}`);
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Login endpoint
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: "Username and password are required" });
        }

        const user = users.find(u => u.username === username);
        
        if (!user) {
            return res.status(401).json({ error: "Invalid username or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid username or password" });
        }

        const token = jwt.sign({ username: user.username, id: user.id }, SECRET_KEY, { expiresIn: '24h' });
        
        console.log(`✅ User logged in: ${username}`);
        res.json({ 
            token,
            user: {
                username: user.username,
                id: user.id
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Profile endpoint (protected)
app.get('/profile', (req, res) => {
    try {
        const auth = req.headers['authorization'];
        if (!auth) {
            return res.status(401).json({ error: "No token provided" });
        }

        const token = auth.split(" ")[1];
        if (!token) {
            return res.status(401).json({ error: "No token provided" });
        }

        const decoded = jwt.verify(token, SECRET_KEY);
        const user = users.find(u => u.username === decoded.username);
        
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json({ 
            message: `Welcome ${decoded.username}`,
            user: {
                username: user.username,
                id: user.id
            }
        });
    } catch (err) {
        res.status(403).json({ error: "Invalid or expired token" });
    }
});

// Get all users (for testing)
app.get('/users', (req, res) => {
    res.json({ count: users.length, users: users.map(u => ({ id: u.id, username: u.username })) });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("\n🚀 ========================================");
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log("✅ In-memory authentication (no database required)");
    console.log("✅ Authentication endpoints ready:");
    console.log("   - POST /register");
    console.log("   - POST /login");
    console.log("   - GET /profile");
    console.log("✅ CORS enabled");
    console.log("========================================\n");
});
