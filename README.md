# Blood Bank Management System

A MERN stack project for managing blood donors, blood requests, inventory levels, and authenticated staff accounts.

## Features

- Staff registration and login with JWT authentication
- Protected API routes
- Donor directory with blood group and contact details
- Blood request tracking with urgency, hospital, and status
- Blood inventory dashboard by blood group
- React dashboard with forms, summary cards, and status views
- Express API connected to MongoDB through Mongoose

## Tech Stack

- Frontend: React, Vite, Context API, CSS
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Auth: JWT, bcryptjs

## Setup

1. Open this folder:

```bash
cd C:\Users\VISHAL\BloodBankManagementSystem
```

2. Install dependencies:

```bash
npm install
npm run install:all
```

In PowerShell on this computer, use `npm.cmd` if `npm` is blocked:

```bash
npm.cmd install
npm.cmd run install:all
```

3. Create the backend environment file:

```bash
copy server\.env.example server\.env
```

4. Edit `server/.env` and set your MongoDB connection string and JWT secret.

5. Run both apps:

```bash
npm run dev
```

If MongoDB is not installed yet, run the in-memory demo API instead:

```bash
npm run dev:demo
```

Optional starter data:

```bash
npm --prefix server run seed
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/dashboard/summary`
- `GET /api/donors`
- `POST /api/donors`
- `PUT /api/donors/:id`
- `DELETE /api/donors/:id`
- `GET /api/requests`
- `POST /api/requests`
- `PUT /api/requests/:id`
- `DELETE /api/requests/:id`
- `GET /api/inventory`
- `POST /api/inventory`
- `PUT /api/inventory/:id`
