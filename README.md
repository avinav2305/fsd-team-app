# FSD Team App

Student Team Members Management Application

## Tech Stack
- Frontend: React.js
- Backend: Node.js + Express
- Database: MongoDB
- File Upload: Multer

## Installation

### Backend
```bash
cd backend
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## API Endpoints
- GET /api/members - get all members
- GET /api/members/:id - get single member
- POST /api/members - add member (with image)
- PUT /api/members/:id - update member
- DELETE /api/members/:id - delete member

## How to Run
1. Start backend: `node server.js` (port 5000)
2. Start frontend: `npm start` (port 3000)
3. Open `http://localhost:3000`