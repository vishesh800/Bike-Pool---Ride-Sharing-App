# BikePool Backend Server

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Database Setup

Make sure MySQL is running on your system, then:

1. Open MySQL command line or MySQL Workbench
2. Run the SQL script:
```bash
mysql -u root -p < setup.sql
```
Or manually run the SQL commands from `setup.sql` file

3. Update database credentials in `db.js` if needed:
   - host: "localhost"
   - user: "root"
   - password: "1234" (change this to your MySQL password)
   - database: "bikepool"

### 3. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:3000`

### 4. Test the Server

Open your browser or use curl:
```bash
curl http://localhost:3000/
```

You should see: `{"message":"Backend working!"}`

## API Endpoints

### Authentication

**POST /register**
- Register a new user
- Body: `{ "username": "user@example.com", "password": "password123" }`
- Response: `{ "message": "User registered successfully" }`

**POST /login**
- Login with username and password
- Body: `{ "username": "user@example.com", "password": "password123" }`
- Response: `{ "token": "jwt_token_here", "user": { "username": "...", "id": 1 } }`

**GET /profile**
- Get user profile (requires authentication)
- Headers: `Authorization: Bearer <token>`
- Response: `{ "message": "Welcome username", "user": {...} }`

### Rides

**GET /rides**
- Get all available rides
- Response: Array of ride objects

## Troubleshooting

### Server not starting?
- Check if port 3000 is already in use
- Make sure all dependencies are installed: `npm install`
- Check MySQL is running and database exists

### Database connection error?
- Verify MySQL is running
- Check credentials in `db.js`
- Make sure database `bikepool` exists
- Run `setup.sql` to create tables

### Authentication not working?
- Check browser console for errors
- Verify server is running on port 3000
- Check network tab in browser dev tools
- Make sure CORS is enabled (already included in server.js)

