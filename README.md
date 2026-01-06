# MERN Stack Application

A full-stack MERN (MongoDB, Express, React, Node.js) application with authentication, item management, and user profiles.

## Features

- 🔐 User authentication (register/login)
- 📦 Item CRUD operations
- 🔍 Search and filter functionality
- 👤 User profile management
- 🎨 Modern, responsive UI
- 🔒 Protected routes
- 📱 Mobile-friendly design

## Tech Stack

### Backend
- Node.js & Express
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing
- Express validation
- Rate limiting
- Request logging

### Frontend
- React 18
- React Router v6
- Vite
- Axios
- Context API for state management

## Project Structure

```
mern-app/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── userController.js
│   │   └── itemController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorHandler.js
│   │   ├── rateLimiter.js
│   │   └── logger.js
│   ├── models/
│   │   ├── User.js
│   │   └── Item.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   └── itemRoutes.js
│   ├── utils/
│   │   └── validation.js
│   ├── logs/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── PrivateRoute.jsx
    │   │   ├── Loading.jsx
    │   │   ├── Toast.jsx
    │   │   ├── Modal.jsx
    │   │   └── SearchBar.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Profile.jsx
    │   │   └── ItemDetail.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── utils/
    │   │   └── helpers.js
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. **Backend Setup**
```bash
cd backend
npm install
```

2. **Create .env file**
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-app
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:5173
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install
```

### Running the Application

1. **Start MongoDB** (if running locally)
```bash
mongod
```

2. **Start Backend Server**
```bash
cd backend
npm run dev
```

3. **Start Frontend Development Server**
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update profile (protected)
- `PUT /api/users/change-password` - Change password (protected)

### Items
- `GET /api/items` - Get all items (with filters)
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create item (protected)
- `PUT /api/items/:id` - Update item (protected)
- `DELETE /api/items/:id` - Delete item (protected)
- `GET /api/items/my/items` - Get user's items (protected)

## Features in Detail

### Authentication
- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes on both frontend and backend
- Persistent login with localStorage

### Item Management
- Create, read, update, delete items
- Image upload support (URL-based)
- Category filtering
- Search functionality
- Stock management

### User Interface
- Modern, gradient-based design
- Responsive layout
- Toast notifications
- Modal dialogs
- Loading states
- Error handling

## Security Features
- Rate limiting on API endpoints
- JWT token validation
- Password strength requirements
- Input validation
- CORS protection
- Helmet security headers

## License
ISC
