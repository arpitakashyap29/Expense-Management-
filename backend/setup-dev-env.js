const fs = require('fs');
const path = require('path');

// Development environment variables (for testing without external services)
const envContent = `# MongoDB Connection String (using local MongoDB or placeholder)
MONGO_URI=mongodb://localhost:27017/expense-manager

# JWT Secret
JWT_SECRET=expense-manager-dev-secret-key-2024

# Email Configuration (placeholder for development)
EMAIL_USER=test@example.com
EMAIL_PASS=test-password

# Server Port
PORT=5000

# Development mode
NODE_ENV=development
`;

// Create .env file
const envPath = path.join(__dirname, '.env');

try {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Development .env file created successfully!');
    console.log('🚀 Backend is ready for development mode');
    console.log('');
    console.log('📝 Note: This is a development setup with:');
    console.log('   - Local MongoDB connection (mongodb://localhost:27017)');
    console.log('   - Test email credentials');
    console.log('   - Development JWT secret');
    console.log('');
    console.log('🔧 To use real services later, update .env with:');
    console.log('   - Real MongoDB Atlas connection string');
    console.log('   - Real Gmail credentials');
} catch (error) {
    console.error('❌ Error creating .env file:', error.message);
} 