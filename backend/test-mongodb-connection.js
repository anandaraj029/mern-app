// test-mongodb-connection.js
require('dotenv').config();
const mongoose = require('mongoose');

console.log('🧪 Testing MongoDB Connection\n');
console.log('='.repeat(60));
console.log('\n📝 Connection Details:');
console.log('URI:', process.env.MONGODB_URI);
console.log('\n🔌 Attempting to connect...\n');

mongoose.connect(process.env.MONGODB_URI, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
})
    .then((conn) => {
        console.log('✅ SUCCESS! MongoDB Connected');
        console.log(`📊 Host: ${conn.connection.host}`);
        console.log(`📊 Database: ${conn.connection.name}`);
        console.log(`📊 Port: ${conn.connection.port}`);
        console.log('\n' + '='.repeat(60));
        console.log('✅ Your MongoDB connection is working perfectly!');
        console.log('='.repeat(60));
        process.exit(0);
    })
    .catch((error) => {
        console.log('❌ FAILED! MongoDB Connection Error\n');
        console.log('Error Message:', error.message);
        console.log('\n💡 Possible Solutions:');
        console.log('1. Check if password contains special characters (@, :, /, etc.)');
        console.log('   - URL encode them: @ = %40, : = %3A, / = %2F');
        console.log('2. Verify MongoDB Atlas cluster is running');
        console.log('3. Check Network Access in MongoDB Atlas');
        console.log('   - Add your IP or use 0.0.0.0/0 for testing');
        console.log('4. Verify database user exists with correct permissions');
        console.log('\n' + '='.repeat(60));
        process.exit(1);
    });
