// test-registration.js - Test registration endpoint
require('dotenv').config();
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testRegistration() {
    console.log('🧪 Testing Registration Endpoint\n');
    console.log('='.repeat(50));

    // Test data
    const testUser = {
        name: 'Test User',
        email: `test${Date.now()}@example.com`, // Unique email
        password: 'test123456'
    };

    console.log('\n📝 Test User Data:');
    console.log(JSON.stringify(testUser, null, 2));

    try {
        console.log('\n🚀 Sending POST request to /api/users/register...\n');

        const response = await axios.post(`${API_URL}/users/register`, testUser, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        console.log('✅ Registration Successful!\n');
        console.log('Response Status:', response.status);
        console.log('Response Data:');
        console.log(JSON.stringify(response.data, null, 2));

    } catch (error) {
        console.log('❌ Registration Failed!\n');

        if (error.response) {
            console.log('Status Code:', error.response.status);
            console.log('Error Message:', error.response.data.message || error.response.data);
            console.log('\nFull Error Response:');
            console.log(JSON.stringify(error.response.data, null, 2));
        } else if (error.request) {
            console.log('❌ No response from server');
            console.log('Is the backend running on port 5000?');
            console.log('Check: http://localhost:5000/api/health');
        } else {
            console.log('Error:', error.message);
        }
    }

    console.log('\n' + '='.repeat(50));
}

// Run test
testRegistration();
