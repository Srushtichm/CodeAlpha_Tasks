# ConnectSphere 🌐

**ConnectSphere – A Social Media Platform**

ConnectSphere is a full-stack social media web application that allows users to connect with people, share posts, interact through likes and comments, and manage their profiles.

## Features

- User registration and login
- Secure password hashing and JWT authentication
- User profile management
- Profile picture and bio updates
- Discover other users
- Follow and unfollow users
- Create and delete posts
- Like and unlike posts
- Add and view comments
- Responsive user interface

## Technology Stack

**Frontend**
- React.js
- Vite
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication**
- JSON Web Tokens (JWT)
- bcrypt

## Project Structure

```text
ConnectSphere/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── package.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Srushtichm/ConnectSphere.git
cd ConnectSphere
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and configure:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Use your own credentials. Never upload `.env` to GitHub.

### 4. Start the backend

```bash
node server/server.js
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

## GitHub Repository

https://github.com/Srushtichm/ConnectSphere

## Future Enhancements

- Real-time messaging
- Notifications
- Image uploads
- Search functionality
- Enhanced user experience

---

**Developed as a Full-Stack Web Development Project.**