# HelpDesk — IT Ticketing System

A full-stack IT support ticketing system built with React, Node.js, Express, and MySQL.

## Features

- 🔐 JWT authentication with role-based access (Admin, Agent, User)
- 🎫 Full ticket lifecycle management — Open → In Progress → Resolved → Closed
- 🏷️ Priority levels — Low, Medium, High, Critical
- 🔍 Search and filter tickets by status and priority
- 💬 Comment system on tickets
- 📊 Dashboard with live stats
- 👥 User management panel
- 🌙 Dark mode UI

## Tech Stack

**Frontend:** React 18, Vite, React Router, Axios, Lucide React  
**Backend:** Node.js, Express.js  
**Database:** MySQL  
**Auth:** JWT, bcryptjs

## Project Structure

```
helpdesk-app/
├── client/                 # React frontend
│   └── src/
│       ├── api/            # Axios config
│       ├── components/     # Layout, Badge
│       └── pages/          # Dashboard, Tickets, TicketDetail, NewTicket, Users
└── server/                 # Express backend
    ├── middleware/         # JWT auth
    ├── routes/             # auth, tickets, users
    ├── db.js               # MySQL connection pool
    └── index.js            # Entry point
```

## Setup

### Prerequisites
- Node.js
- MySQL

### Database
```sql
CREATE DATABASE helpdesk_db;
```
Then run the full schema from `server/schema.sql`.

### Backend
```bash
cd server
npm install
# Create .env file with your DB credentials
node index.js
```

### Frontend
```bash
cd client
npm install
npm run dev
```

### Environment Variables
Create `server/.env`:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=helpdesk_db
JWT_SECRET=your_jwt_secret
PORT=5000

## Screenshots

> Dashboard, ticket list, and ticket detail views available in `/screenshots`

## Author

**Jed Asamba** — [github.com/jedasamba](https://github.com/jedasamba)
