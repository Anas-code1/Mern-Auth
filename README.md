# MERN Auth — Authentication Starter

> A React client and Node.js API demonstrating user authentication with MongoDB and signed tokens.

## Technology

- **Client:** React, Vite, React Router, Tailwind CSS, Axios, React Toastify
- **API:** Node.js, Express, MongoDB/Mongoose
- **Authentication:** JWT, bcrypt, cookie parsing
- **Email:** Nodemailer

## Features and architecture

The client and server are separate projects. The Express API exposes authentication and user routes, connects to MongoDB, and configures cross-origin requests for the local Vite client and the deployed front end. The server dependencies include password hashing, JWT handling, cookies, and email delivery.

## Run locally

Install and start the client and server in separate terminals:

```bash
cd server
npm install
npm run server
```

```bash
cd client
npm install
npm run dev
```

Set required server configuration in an untracked local environment file. Keep all credentials in local, untracked environment configuration. No authentication-performance or adoption metrics are available.