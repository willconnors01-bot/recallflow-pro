# RecallFlow Pro

## Project Description

RecallFlow Pro is a full-stack flashcard learning application that allows users to register, log in, create flashcards, study them, and track their learning history.

The project extends a basic flashcard CRUD application into a modern single-page application using React, JWT authentication, role-based access control, and MongoDB. It is designed to help learners organise study material into decks and review their progress over time.

## Main Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control for admin users
- Create, read, update, and delete flashcards
- Live search and difficulty filtering
- Study mode with reveal-answer functionality
- Learning history tracking
- Admin dashboard showing users, platform statistics, and learning history
- Responsive React interface

## Conceptual Entities

The app uses three main database entities:

1. **User**
   - Stores registered users, hashed passwords, and roles.
   - Supports authentication and admin access.

2. **Flashcard**
   - Stores each user's flashcards.
   - Includes question, answer, deck, difficulty, and owner.

3. **ViewHistory**
   - Stores study activity.
   - Records which user studied which flashcard and when.

## Technical Stack

### Frontend
- React
- Vite
- React Router
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- JWT
- bcryptjs

### Database
- MongoDB Atlas
- Mongoose

## Folder Structure

```text
recallflow-pro/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Admin.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Study.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── middleware/
│   │   ├── adminMiddleware.js
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Flashcard.js
│   │   ├── User.js
│   │   └── ViewHistory.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── flashcardRoutes.js
│   │   └── historyRoutes.js
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore