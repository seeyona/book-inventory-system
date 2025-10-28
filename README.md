# Book Inventory System

A MERN stack application for managing book inventory with CRUD operations.

## Features

- Add, edit, delete, and view books
- Search/filter books by title, author, or genre
- Dark mode toggle
- Toast notifications
- Responsive Material UI design
- Real-time UI updates

## Prerequisites

- Node.js
- MongoDB
- npm or yarn

## Setup Instructions

1. Clone the repository
2. Install dependencies:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env` in the backend folder
   - Update MongoDB URI if needed

4. Start the application:

```bash
# Start backend server (from backend directory)
npm run dev

# Start frontend development server (from frontend directory)
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## API Endpoints

- POST /api/books - Add a new book
- GET /api/books - Get all books
- PUT /api/books/:id - Update a book
- DELETE /api/books/:id - Delete a book

## Technologies Used

- Frontend:
  - React.js
  - Material UI
  - Axios
  - React-Toastify

- Backend:
  - Node.js
  - Express
  - MongoDB
  - Mongoose

## Project Structure

```
.
├── backend/
│   ├── models/
│   │   └── Book.js
│   ├── routes/
│   │   └── bookRoutes.js
│   ├── server.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AddBookForm.js
    │   │   ├── BookList.js
    │   │   ├── EditBookModal.js
    │   │   └── DeleteConfirmationPopup.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```