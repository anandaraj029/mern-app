# MERN App Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas account** (or local MongoDB installation)
- **Git** (optional, for version control)

## Step-by-Step Installation

### 1. Install Backend Dependencies

Open a terminal and navigate to the backend folder:

```bash
cd backend
npm install
```

This will install:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- cors
- dotenv
- helmet
- morgan
- express-rate-limit
- express-validator

### 2. Configure Backend Environment

Create a `.env` file in the `backend` folder:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:5173
```

**Important:** Replace `your-mongodb-connection-string` with your actual MongoDB connection string.

### 3. Install Frontend Dependencies

Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- vite

### 4. Configure Frontend Environment (Optional)

If you need custom environment variables, create a `.env` file in the `frontend` folder:

```bash
cp .env.example .env
```

## Running the Application

### Development Mode

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:5173`

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend:**
```bash
cd backend
npm start
```

## Verify Installation

1. Open your browser and go to `http://localhost:5173`
2. You should see the MERN App homepage
3. Check backend health: `http://localhost:5000/api/health`

## Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB connection string is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure MongoDB service is running (if using local installation)

### Port Already in Use
If port 5000 or 5173 is already in use, change the port in:
- Backend: `.env` file (`PORT=5001`)
- Frontend: `vite.config.js` (server.port)

### Module Not Found Errors
Run `npm install` again in the respective folder

### CORS Errors
Ensure `CORS_ORIGIN` in backend `.env` matches your frontend URL

## Next Steps

After successful installation:
1. Create a user account via the Register page
2. Login with your credentials
3. Start creating items from the Dashboard
4. Explore all features

For deployment instructions, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
