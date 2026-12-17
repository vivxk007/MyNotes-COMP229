
# MyNotes

MyNotes is a simple notes management web application created for my COMP229 Web Application Development project.

The application allows users to create an account, log in, and manage their personal notes. Users can add, view, edit, and delete notes.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT for user authentication
- React, Vite and React Router

## Features

- User registration and login
- Create, view, update, and delete notes
- View and update user profile
- Password hashing using bcryptjs
- JWT authentication
- Users can only access their own notes

## Part 2

Vivek Vadassery · 301372847 · Centennial College COMP229 · Individual project with professor approval

[External Design Document v3](docs/EDD-v3.md) · [Release checklist and backlog](docs/Release.md)

## Local setup

Use Node 24 or newer with npm and start local MongoDB on port 27017.
In server run `npm ci`. If .env is missing, copy .env.example to .env and fill JWT_SECRET with the output of `openssl rand -hex 32`. Keep it private.
From the repository root run these in separate terminals.

```sh
cd server
npm start
```

```sh
cd client
npm ci
npm run dev -- --strictPort
```

Open http://localhost:5173 and sign up. The default API is http://localhost:5000/api.
For another port change server PORT and client/.env VITE_API_URL together. Restart both processes.

## Testing

In client run `npm test` and `npm run build`. For isolated integration tests stop both development processes and use three terminals from the repository root.

```sh
cd server && PORT=5051 MONGODB_URI=mongodb://127.0.0.1:27017/mynotes_part2_test npm start
```
```sh
cd client && VITE_API_URL=http://localhost:5051/api npm run dev -- --strictPort
```
```sh
node server/privacy.test.js
cd client
npx cypress install
npm run e2e
```

Tests create temporary users and delete them on success. Cypress writes screenshots under client/cypress/screenshots. Saved submission evidence is separate in docs/evidence.

## API

POST /api/users/register and /api/users/login return a profile and token.
Send Authorization with Bearer and the token for the remaining routes.

- GET, PATCH, DELETE /api/users/me
- GET, POST /api/notes
- GET, PATCH, DELETE /api/notes/:id

## Deployment plan

1. Create an Atlas database user with readWrite limited to mynotes. Allow the API host's outbound IP addresses. Set MONGODB_URI privately using the Atlas driver URI with /mynotes and URL-encoded credentials.
2. Configure a Node web service rooted in server. Build with `npm ci --omit=dev`, start with `npm start`, use the host PORT and set a new random JWT_SECRET. Set CLIENT_ORIGIN to the exact HTTPS frontend origin without a trailing slash. Verify GET / returns the welcome JSON.
3. Configure a static site rooted in client. Set VITE_API_URL to the HTTPS service URL ending in /api. This value is public. Build with `npm ci && npm run build`, publish dist and rewrite missing paths to /index.html with status 200.
4. Verify direct refresh on /profile, sign-in, CRUD and isolation using test accounts. Record both verified URLs in the EDD. Keep all credentials out of Git and screenshots.
