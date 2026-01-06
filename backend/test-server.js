// test-server.js - Quick test to check for errors
require('dotenv').config();

console.log('Testing imports...');

try {
    console.log('1. Testing database connection...');
    const connectDB = require('./config/database');
    console.log('✓ Database module loaded');

    console.log('2. Testing errorHandler...');
    const { errorHandler } = require('./middleware/errorHandler');
    console.log('✓ ErrorHandler loaded');

    console.log('3. Testing logger...');
    const { setupLogger, requestLogger } = require('./middleware/logger');
    console.log('✓ Logger loaded');

    console.log('4. Testing rateLimiter...');
    const { apiLimiter } = require('./middleware/rateLimiter');
    console.log('✓ RateLimiter loaded');

    console.log('5. Testing routes...');
    const userRoutes = require('./routes/userRoutes');
    const itemRoutes = require('./routes/itemRoutes');
    console.log('✓ Routes loaded');

    console.log('\n✅ All modules loaded successfully!');
} catch (error) {
    console.error('\n❌ Error found:');
    console.error(error.message);
    console.error('\nStack trace:');
    console.error(error.stack);
}
