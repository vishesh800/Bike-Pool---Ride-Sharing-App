# 🚀 Quick Start Guide

## Step 1: Setup Database

1. **Make sure MySQL is running** on your system

2. **Create the database and tables:**
   - Open MySQL command line or MySQL Workbench
   - Run the SQL commands from `setup.sql` file
   - Or use this command:
   ```bash
   mysql -u root -p < setup.sql
   ```

3. **Update database credentials** in `db.js` if needed:
   - Change `password: "1234"` to your MySQL password
   - Change `user: "root"` if you use a different MySQL user

## Step 2: Install Dependencies

```bash
cd backend
npm install
```

## Step 3: Start the Server

**Option 1: Development mode (auto-reload on changes)**
```bash
npm run dev
```

**Option 2: Production mode**
```bash
npm start
```

You should see:
```
✅ MySQL Connected successfully!
Server running on http://localhost:3000
```

## Step 4: Test the Server

Open browser: http://localhost:3000

You should see: `{"message":"Backend working!"}`

## Troubleshooting

### ❌ "MySQL Connection Error"
- **Solution:** Check MySQL is running and database exists
- Run `setup.sql` to create database and tables
- Verify credentials in `db.js`

### ❌ "Port 3000 already in use"
- **Solution:** Stop other services using port 3000, or change PORT in server.js

### ❌ "Cannot find module 'mysql2'"
- **Solution:** Run `npm install` in the backend folder

### ❌ "Table 'users' doesn't exist"
- **Solution:** Run the SQL commands from `setup.sql` file

## Testing Authentication

### Test Registration:
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test@example.com","password":"test123"}'
```

### Test Login:
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test@example.com","password":"test123"}'
```

## Frontend Connection

The frontend is already configured to connect to `http://localhost:3000`

Make sure:
- ✅ Server is running on port 3000
- ✅ CORS is enabled (already done in server.js)
- ✅ Database connection is working

