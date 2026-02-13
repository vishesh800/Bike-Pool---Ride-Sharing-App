# Bikepooling Platform

A web application to connect cyclists for shared rides, making commutes more social, sustainable, and accessible.

---

## Table of Contents
- [Features](#features)
- [Project Structure](#project-structure)
- [Frontend Setup](#frontend-setup)
- [Backend Setup](#backend-setup)
- [Authentication](#authentication)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Features
- Find and offer bike rides
- User authentication (email/password, Google OAuth-ready)
- Filter rides by location, date, time, and preferences
- Join rides and see ride details
- Responsive, modern UI (Tailwind CSS)

---

## Project Structure
```
Bikepooling/
  ├── index.html, findRide.html, ...      # Frontend pages
  ├── assets/
  │     ├── css/                         # CSS files (shared and page-specific)
  │     └── js/                          # JS files (shared and page-specific)
  ├── backend/                           # Backend (Node.js/Express)
  │     ├── routes/
  │     ├── controllers/
  │     ├── models/
  │     ├── middleware/
  │     ├── config/
  │     ├── server.js
  │     └── package.json
  └── README.md
```

---

## Frontend Setup
1. Open `index.html` or any page in your browser.
2. All styles are in `assets/css/`, scripts in `assets/js/`.
3. To add a new page, copy the structure and link the appropriate CSS/JS files.

---

## Backend Setup
1. Navigate to the `backend` folder:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file (see `.env.example` for required variables):
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```
4. Start the server:
   ```sh
   npm start
   ```

---

## Authentication
- Email/password registration and login (JWT-based)
- Google OAuth (optional, enable by adding credentials to `.env`)
- Protect routes using the provided middleware

---

## Deployment
- **Frontend**: Deploy static files to Vercel, Netlify, or AWS S3.
- **Backend**: Deploy to Vercel (Serverless), AWS (Elastic Beanstalk/Lambda), or Heroku.
- Set environment variables in your deployment platform.

---

## Contributing
1. Fork the repo and create your branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -m 'Add some feature'`
3. Push to the branch: `git push origin feature/your-feature`
4. Open a pull request

---

## License
[MIT](LICENSE) 