const fs = require('fs');
const path = require('path');

// Environment variables template
const envContent = `# MongoDB Connection String (get this from MongoDB Atlas)
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-manager?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=expense-manager-super-secret-jwt-key-2024

# Email Configuration (for OTP)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Server Port
PORT=5000
`;

// Create .env file
const envPath = path.join(__dirname, '.env');

try {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ .env file created successfully!');
    console.log('📝 Please update the following variables in .env:');
    console.log('   - MONGO_URI: Your MongoDB connection string');
    console.log('   - EMAIL_USER: Your Gmail address');
    console.log('   - EMAIL_PASS: Your Gmail app password');
    console.log('');
    console.log('🔗 For MongoDB Atlas setup:');
    console.log('   1. Go to https://cloud.mongodb.com');
    console.log('   2. Create a free cluster');
    console.log('   3. Get your connection string');
    console.log('');
    console.log('📧 For Gmail setup:');
    console.log('   1. Enable 2-factor authentication');
    console.log('   2. Generate an app password');
    console.log('   3. Use that password in EMAIL_PASS');
} catch (error) {
    console.error('❌ Error creating .env file:', error.message);
} 