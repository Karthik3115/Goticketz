# Goticketz

A full-stack event ticketing platform built with React (Vite) and Node.js/Express.

## Project Structure

```
Goticketz/
├── Goticketz_client/   # React frontend (Vite)
└── Goticketz_server/   # Node.js/Express backend
```

## Tech Stack

- **Frontend:** React 19, React Router, Axios, React Toastify, QRCode
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, QRCode

## Getting Started

### Server
```bash
cd Goticketz_server
npm install
# Create a .env file with MONGO_URI, PORT, JWT_SECRET
npm run dev
```

### Client
```bash
cd Goticketz_client
npm install
npm run dev
```
