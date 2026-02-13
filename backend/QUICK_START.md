# 🚀 Quick Start - BikePool Backend

## Automatic Setup (Recommended)

Just run:
```bash
npm start
```

The server will:
1. ✅ Automatically create the database if it doesn't exist
2. ✅ Automatically create all required tables
3. ✅ Connect to MySQL
4. ✅ Start the authentication server on port 3000

## Manual Setup (If needed)

### 1. Update Database Credentials

Edit `backend/db.js`:
```javascript
const DB_CONFIG = {
  host: "localhost",
  user: "root",           // Your MySQL username
  password: "1234",       // Your MySQL password
  database: "bikepool"
};
```

### 2. Start MySQL Server

Make sure MySQL is running on your system.

### 3. Start the Backend Server

```bash
cd backend
npm install    # Only needed first time
npm start      # Starts server with auto-database setup
```

Or for development (auto-reload):
```bash
npm run dev
```

## What Happens on Startup

1. **Database Initialization**
   - Connects to MySQL server
   - Creates `bikepool` database if it doesn't exist
   - Creates `users` table for authentication
   - Creates `rides` table for ride listings

2. **Server Startup**
   - Starts Express server on port 3000
   - Enables CORS for frontend connections
   - Sets up authentication endpoints

3. **Ready to Use**
   - Frontend can now connect to `http://localhost:3000`
   - Login/Signup will work automatically
   - Auth-guard.js will use the backend for authentication

## API Endpoints

- **POST /register** - Register new user
- **POST /login** - Login user (returns JWT token)
- **GET /profile** - Get user profile (requires token)
- **GET /rides** - Get all rides

## Troubleshooting

### ❌ "MySQL Connection Error"
- **Fix:** Make sure MySQL server is running
- **Fix:** Check username/password in `db.js`

### ❌ "Database error" when registering/login
- **Fix:** Wait a few seconds after server starts (database is initializing)
- **Fix:** Check MySQL is running and accessible

### ❌ "Port 3000 already in use"
- **Fix:** Stop other services on port 3000
- **Fix:** Or change PORT in `server.js`

## Testing

Once server is running, test with:

```bash
# Test server
curl http://localhost:3000/

# Test registration
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test@example.com","password":"test123"}'

# Test login
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test@example.com","password":"test123"}'
```

## Frontend Integration

The frontend is already configured to:
- Connect to `http://localhost:3000`
- Use `/login` and `/register` endpoints
- Store JWT tokens in localStorage
- Work with auth-guard.js automatically

Just start the server and everything will work! 🎉

