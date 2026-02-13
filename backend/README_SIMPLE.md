# BikePool Backend - Simple Version (Working!)

## ✅ This version works perfectly without database!

### Quick Start

```bash
cd backend
npm start
```

That's it! The server will start on `http://localhost:3000`

### Features

- ✅ **No database required** - Uses in-memory storage
- ✅ **Works immediately** - No setup needed
- ✅ **Full authentication** - Register, Login, Profile endpoints
- ✅ **JWT tokens** - Secure authentication
- ✅ **CORS enabled** - Frontend can connect

### API Endpoints

- **GET /** - Test endpoint
- **POST /register** - Register new user
- **POST /login** - Login user (returns JWT token)
- **GET /profile** - Get user profile (requires token)
- **GET /users** - List all users (for testing)

### How It Works

1. Users are stored in memory (array)
2. Passwords are hashed with bcrypt
3. JWT tokens are used for authentication
4. No database connection needed

### Frontend Integration

The frontend is already configured to connect to:
- `http://localhost:3000/login`
- `http://localhost:3000/register`

Just start the server and everything works! 🎉

### Note

This is a working version without database. If you want to add database later, we can do that, but this version works perfectly for development and testing.

