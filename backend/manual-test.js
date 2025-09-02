const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/auth';

// Test data
const testUser = {
    name: 'Manual Test User',
    email: 'manual@test.com'
};

let currentOtp = '';
let authToken = '';

// Helper function to make requests
const makeRequest = async (method, endpoint, data = null) => {
    try {
        const config = {
            method,
            url: `${BASE_URL}${endpoint}`,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (data) {
            config.data = data;
        }

        const response = await axios(config);
        return { success: true, data: response.data, status: response.status };
    } catch (error) {
        return {
            success: false,
            error: error.response?.data || error.message,
            status: error.response?.status
        };
    }
};

// Individual test functions
const testRegister = async () => {
    console.log('\n🔵 Testing Register Endpoint...');
    console.log('📤 Sending:', testUser);

    const result = await makeRequest('POST', '/register', testUser);

    if (result.success) {
        console.log('✅ Register successful:', result.data);
        if (result.data.otp) {
            currentOtp = result.data.otp;
            console.log(`📧 OTP received: ${currentOtp}`);
        }
    } else {
        console.log('❌ Register failed:', result.error);
    }

    return result.success;
};

const testVerifyOtp = async () => {
    console.log('\n🔵 Testing Verify OTP Endpoint...');
    console.log('📤 Sending:', { email: testUser.email, otp: currentOtp });

    const result = await makeRequest('POST', '/verify-otp', {
        email: testUser.email,
        otp: currentOtp
    });

    if (result.success) {
        console.log('✅ OTP verification successful:', result.data);
    } else {
        console.log('❌ OTP verification failed:', result.error);
    }

    return result.success;
};

const testLogin = async () => {
    console.log('\n🔵 Testing Login Endpoint...');
    console.log('📤 Sending:', { email: testUser.email });

    const result = await makeRequest('POST', '/login', {
        email: testUser.email
    });

    if (result.success) {
        console.log('✅ Login OTP sent:', result.data);
        if (result.data.otp) {
            currentOtp = result.data.otp;
            console.log(`📧 Login OTP received: ${currentOtp}`);
        }
    } else {
        console.log('❌ Login failed:', result.error);
    }

    return result.success;
};

const testLoginVerify = async () => {
    console.log('\n🔵 Testing Login Verify Endpoint...');
    console.log('📤 Sending:', { email: testUser.email, otp: currentOtp });

    const result = await makeRequest('POST', '/login-verify', {
        email: testUser.email,
        otp: currentOtp
    });

    if (result.success) {
        console.log('✅ Login verification successful:', result.data);
        if (result.data.token) {
            authToken = result.data.token;
            console.log(`🔑 JWT Token received: ${authToken.substring(0, 20)}...`);
        }
    } else {
        console.log('❌ Login verification failed:', result.error);
    }

    return result.success;
};

const testUsersList = async () => {
    console.log('\n🔵 Testing Users List Endpoint...');
    try {
        const response = await axios.get('http://localhost:5000/api/test/users');
        console.log('✅ Users list retrieved:', response.data);
        return true;
    } catch (error) {
        console.log('❌ Failed to get users list:', error.response?.data || error.message);
        return false;
    }
};

// Interactive menu
const showMenu = () => {
    console.log('\n📋 Manual Testing Menu:');
    console.log('1. Test Register');
    console.log('2. Test Verify OTP');
    console.log('3. Test Login');
    console.log('4. Test Login Verify');
    console.log('5. Test Users List');
    console.log('6. Run Full Flow Test');
    console.log('7. Exit');
    console.log('\nEnter your choice (1-7):');
};

// Full flow test
const runFullFlow = async () => {
    console.log('\n🚀 Running Full Authentication Flow...');

    await testRegister();
    await testVerifyOtp();
    await testLogin();
    await testLoginVerify();
    await testUsersList();

    console.log('\n✅ Full flow test completed!');
};

// Main function
const main = async () => {
    console.log('🔧 Manual Endpoint Testing Tool');
    console.log('📍 Server URL:', BASE_URL);

    // For now, let's run the full flow test
    await runFullFlow();
};

// Run the main function
main().catch(console.error); 