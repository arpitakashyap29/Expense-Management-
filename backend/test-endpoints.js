const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/auth';

// Test data
const testUser = {
    name: 'Test User',
    email: 'test@example.com'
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

// Test functions
const testRegister = async () => {
    console.log('\n🔵 Testing Register Endpoint...');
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

const testInvalidOtp = async () => {
    console.log('\n🔵 Testing Invalid OTP...');
    const result = await makeRequest('POST', '/verify-otp', {
        email: testUser.email,
        otp: '000000'
    });

    if (!result.success) {
        console.log('✅ Invalid OTP correctly rejected:', result.error);
    } else {
        console.log('❌ Invalid OTP was accepted (this is wrong)');
    }

    return !result.success;
};

const testDuplicateRegistration = async () => {
    console.log('\n🔵 Testing Duplicate Registration...');
    const result = await makeRequest('POST', '/register', testUser);

    if (!result.success) {
        console.log('✅ Duplicate registration correctly rejected:', result.error);
    } else {
        console.log('❌ Duplicate registration was accepted (this is wrong)');
    }

    return !result.success;
};

const testNonExistentUser = async () => {
    console.log('\n🔵 Testing Login with Non-existent User...');
    const result = await makeRequest('POST', '/login', {
        email: 'nonexistent@example.com'
    });

    if (!result.success) {
        console.log('✅ Non-existent user correctly rejected:', result.error);
    } else {
        console.log('❌ Non-existent user was accepted (this is wrong)');
    }

    return !result.success;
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

// Main test runner
const runTests = async () => {
    console.log('🚀 Starting Backend Endpoint Tests...');
    console.log('📍 Base URL:', BASE_URL);

    const tests = [
        { name: 'Register', fn: testRegister },
        { name: 'Verify OTP', fn: testVerifyOtp },
        { name: 'Login', fn: testLogin },
        { name: 'Login Verify', fn: testLoginVerify },
        { name: 'Invalid OTP', fn: testInvalidOtp },
        { name: 'Duplicate Registration', fn: testDuplicateRegistration },
        { name: 'Non-existent User', fn: testNonExistentUser },
        { name: 'Users List', fn: testUsersList }
    ];

    let passedTests = 0;
    let totalTests = tests.length;

    for (const test of tests) {
        try {
            const result = await test.fn();
            if (result) passedTests++;
        } catch (error) {
            console.log(`❌ Test "${test.name}" failed with error:`, error.message);
        }
    }

    console.log('\n📊 Test Results:');
    console.log(`✅ Passed: ${passedTests}/${totalTests}`);
    console.log(`❌ Failed: ${totalTests - passedTests}/${totalTests}`);

    if (passedTests === totalTests) {
        console.log('🎉 All tests passed! Your backend is working correctly.');
    } else {
        console.log('⚠️  Some tests failed. Please check the implementation.');
    }
};

// Run tests
runTests().catch(console.error); 