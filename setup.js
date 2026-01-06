// setup.js - Run this file with: node setup.js
const fs = require('fs');
const path = require('path');

const projectStructure = {
    'backend': {
        'config': {},
        'controllers': {},
        'middleware': {},
        'models': {},
        'routes': {},
        'utils': {},
        'logs': {}
    },
    'frontend': {
        'public': {},
        'src': {
            'components': {},
            'context': {},
            'pages': {},
            'services': {},
            'utils': {}
        }
    }
};

// Backend Files Content
const backendFiles = {
    'backend/package.json': `{
  "name": "mern-backend",
  "version": "1.0.0",
  "description": "MERN Stack Backend API",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "keywords": ["mern", "backend", "api", "express", "mongodb"],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "express-rate-limit": "^7.1.5",
    "express-validator": "^7.0.1",
    "helmet": "^7.1.0",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.0.0",
    "morgan": "^1.10.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}`,

    'backend/.env.example': `# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/myapp

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# CORS Configuration
CLIENT_URL=http://localhost:5173`,

    'backend/.gitignore': `node_modules/
.env
.env.local
.env.development
.env.production
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.DS_Store
Thumbs.db
.vscode/
.idea/
*.swp
*.swo
coverage/
dist/
build/`,

    'backend/server.js': `require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/database');
const { errorHandler } = require('./middleware/errorHandler');
const { setupLogger } = require('./middleware/logger');
const { apiLimiter } = require('./middleware/rateLimiter');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup Logger
setupLogger(app);

// Rate limiting
app.use('/api/', apiLimiter);

// Import Routes
const userRoutes = require('./routes/userRoutes');
const itemRoutes = require('./routes/itemRoutes');

// Routes
app.use('/api/users', userRoutes);
app.use('/api/items', itemRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'API is running...', 
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(\`🚀 Server running on port \${PORT}\`);
  console.log(\`📍 Environment: \${process.env.NODE_ENV}\`);
});`,

    'backend/config/database.js': `const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    const conn = await mongoose.connect(process.env.MONGODB_URI, options);

    console.log(\`✅ MongoDB Connected: \${conn.connection.host}\`);
    console.log(\`📊 Database Name: \${conn.connection.name}\`);

    mongoose.connection.on('connected', () => {
      console.log('🔗 Mongoose connected to MongoDB');
    });

    mongoose.connection.on('error', (err) => {
      console.error('❌ Mongoose connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('🔌 Mongoose disconnected from MongoDB');
    });

    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('📴 Mongoose connection closed due to app termination');
      process.exit(0);
    });

  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;`,

    'backend/models/User.js': `const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\\S+@\\S+\\.\\S+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);`,

    'backend/models/Item.js': `const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['electronics', 'clothing', 'books', 'home', 'other'],
    default: 'other'
  },
  inStock: {
    type: Boolean,
    default: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

itemSchema.index({ title: 'text', description: 'text' });
itemSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Item', itemSchema);`
};

// Function to create directory structure
function createDirectoryStructure(structure, basePath = '.') {
    Object.keys(structure).forEach(dir => {
        const dirPath = path.join(basePath, dir);
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log(`✅ Created directory: ${dirPath}`);
        }
        if (typeof structure[dir] === 'object') {
            createDirectoryStructure(structure[dir], dirPath);
        }
    });
}

// Function to create files
function createFiles(files) {
    Object.keys(files).forEach(filePath => {
        const fullPath = path.join('.', filePath);
        const dir = path.dirname(fullPath);

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(fullPath, files[filePath]);
        console.log(`✅ Created file: ${filePath}`);
    });
}

// Main setup function
function setup() {
    console.log('🚀 Starting MERN Project Setup...\n');

    // Create directory structure
    console.log('📁 Creating directory structure...');
    createDirectoryStructure(projectStructure);

    console.log('\n📄 Creating backend files...');
    createFiles(backendFiles);

    console.log('\n✨ Project structure created successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. cd backend && npm install');
    console.log('2. Copy .env.example to .env and update values');
    console.log('3. npm run dev (to start backend)');
    console.log('\n4. cd frontend && npm install');
    console.log('5. Copy .env.example to .env and update values');
    console.log('6. npm run dev (to start frontend)');
}

// Run setup
setup();
