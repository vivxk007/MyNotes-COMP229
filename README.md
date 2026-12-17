# MyNotes

MyNotes is a personal notes application for COMP229 Project Part 1. This version contains the Express and MongoDB backend.

## Local setup

1. Start local MongoDB.
2. From the project root, run `cd server` and `npm ci`.
3. In `server/.env`, set `PORT=5000`, `MONGODB_URI=mongodb://127.0.0.1:27017/mynotes`, and `JWT_SECRET` to a long random string. Keep your existing values if they are already configured. You can generate a secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
4. Run `npm start` from `server/`, or use `npm run dev` to restart on file changes. If an earlier MyNotes process is using port 5000, stop it or change `PORT`.
5. Open `http://localhost:5000/` (or use the configured port). The server prints a MongoDB connection message before it starts listening. MongoDB stores users in `Users` and notes in `Notes`.

## API

Send JSON bodies with `Content-Type: application/json`. Registration and login return a user profile and a token. For private routes, send `Authorization: Bearer <token>`. Tokens expire after one hour. Use a password with at least eight characters after trimming and at most 72 UTF-8 bytes.

| Method | Path | Access | Request body | Success |
| --- | --- | --- | --- | --- |
| GET | `/` | Public | — | 200 welcome message |
| POST | `/api/users/register` | Public | `name`, `email`, `password` | 201 profile and token |
| POST | `/api/users/login` | Public | `email`, `password` | 200 profile and token |
| GET | `/api/users/me` | Private | — | 200 profile |
| PATCH | `/api/users/me` | Private | Any of `name`, `email`, `password` | 200 updated profile |
| DELETE | `/api/users/me` | Private | — | 204, deletes the account and its notes |
| POST | `/api/notes` | Private | `title`, `content` | 201 new note |
| GET | `/api/notes` | Private | — | 200 list of your notes |
| GET | `/api/notes/:id` | Private | — | 200 note |
| PATCH | `/api/notes/:id` | Private | `title`, `content`, or both | 200 updated note |
| DELETE | `/api/notes/:id` | Private | — | 204, deletes the note |

Note titles and content must contain text. Invalid input returns 400, invalid credentials or tokens return 401, missing notes or notes owned by another account return 404, and duplicate emails return 409.

## Manual checks

1. Capture the MongoDB connection message and the welcome response.
2. Register two disposable users with different emails. Log in as user A, read the profile, update it, and verify the changes with another GET. If you update the password, check that only the new password works for login.
3. As user A, create a note. Save its `_id`, list your notes, and read and edit the note using its ID.
4. Send a private request without a token and capture the 401. Use user B's token to list notes and to read, edit, and delete user A's note. The list should omit it and each request by ID should return 404.
5. As user A, delete the note, then confirm that reading it gives 404. Create a second note, delete user A's account, then confirm the old token gives 401. In MongoDB Compass, verify that the account and its remaining note are gone and that user B still exists.

In screenshots, hide passwords, password hashes, tokens, and the JWT secret.
