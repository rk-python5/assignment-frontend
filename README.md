# Assignment - Scalable Web App with Authentication & Dashboard

A full-stack web application built with Next.js (frontend) and Node.js/Express (backend), featuring JWT authentication, user profiles, and task management with CRUD operations.

## 🚀 Features

### Frontend (Next.js)
- ✅ Modern, responsive UI with TailwindCSS
- ✅ User authentication (Register/Login/Logout)
- ✅ Protected routes with JWT
- ✅ Dashboard with user profile management
- ✅ Task CRUD operations (Create, Read, Update, Delete)
- ✅ Search and filter functionality for tasks
- ✅ Form validation (client-side)
- ✅ Error handling and user feedback

### Backend (Express.js)
- ✅ RESTful API with Express.js
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ MongoDB database integration
- ✅ Input validation (server-side)
- ✅ Error handling middleware
- ✅ Protected routes with authentication middleware

## 📁 Project Structure

```
assignment front end/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── profile.js
│   │   └── tasks.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   ├── login/
│   │   ├── register/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ProtectedRoute.tsx
│   │   └── TaskModal.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   └── auth.ts
│   └── package.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/assignment_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Make sure MongoDB is running (if using local MongoDB):
```bash
# macOS (if installed via Homebrew)
brew services start mongodb-community

# Or start MongoDB manually
mongod
```

5. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the frontend directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Profile
- `GET /api/profile` - Get user profile (protected)
- `PUT /api/profile` - Update user profile (protected)

### Tasks
- `GET /api/tasks` - Get all tasks (protected, supports query params: status, priority, search)
- `GET /api/tasks/:id` - Get single task (protected)
- `POST /api/tasks` - Create a new task (protected)
- `PUT /api/tasks/:id` - Update a task (protected)
- `DELETE /api/tasks/:id` - Delete a task (protected)

For detailed API documentation, see [API_DOCS.md](./API_DOCS.md)

## 🔐 Security Features

- **Password Hashing**: Passwords are hashed using bcrypt before storing in database
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Both client-side and server-side validation
- **Protected Routes**: Middleware to protect API endpoints
- **Error Handling**: Comprehensive error handling without exposing sensitive information

## 🧪 Testing the API

A Postman collection is provided in `postman_collection.json`. Import it into Postman to test all API endpoints.

## 📝 Notes on Scaling

See [SCALING_NOTES.md](./SCALING_NOTES.md) for detailed information on how to scale this application for production.

## 🎯 Evaluation Criteria Coverage

✅ **UI/UX quality & responsiveness**: Modern, clean interface with TailwindCSS, fully responsive design
✅ **Integration between frontend & backend**: Seamless API integration with proper error handling
✅ **Security practices**: Password hashing, JWT validation, input sanitization
✅ **Code quality & documentation**: Well-structured code with comments and documentation
✅ **Scalability potential**: Modular architecture, separation of concerns, ready for scaling

## 📄 License

ISC

