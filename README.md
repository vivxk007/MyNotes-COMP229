
# MyNotes

MyNotes is a simple notes management web application created for my COMP229 Web Application Development project.

The application allows users to create an account, log in, and manage their personal notes. Users can add, view, edit, and delete notes.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT for user authentication
- React (to be added in Part 2)

## Features

- User registration and login
- Create, view, update, and delete notes
- View and update user profile
- Password encryption using bcryptjs
- JWT authentication
- Users can only access their own notes

## How to Run

1. Make sure MongoDB is running.
2. Open the project folder in VS Code.
3. Open a terminal and navigate to the server folder.
4. Run `npm install` to install the packages.
5. Create a `.env` file inside the server folder with the database connection, port, and JWT secret.
6. Run `npm run dev` to start the backend.

The backend runs at http://localhost:5000.

## API Routes

### User Routes
- POST /api/users/register
- POST /api/users/login
- GET /api/users/me
- PATCH /api/users/me
- DELETE /api/users/me

### Note Routes
- GET /api/notes
- POST /api/notes
- GET /api/notes/:id
- PATCH /api/notes/:id
- DELETE /api/notes/:id

## Testing

I used Thunder Client in VS Code to test the API routes.

I tested user registration, login, and the CRUD operations for notes. I also tested JWT authentication to make sure users cannot access another user's notes.

## Project Status

Part 1 focuses on the backend, MongoDB database, and API testing.

The React frontend will be added in Part 2.
