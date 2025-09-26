#!/usr/bin/env node

const { execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 Oregon Care Home Management System - Cloud Setup');
console.log('==================================================\n');

console.log('This script will help you set up the database and deploy to Vercel.\n');

console.log('📋 Prerequisites:');
console.log('1. Neon account: https://console.neon.tech/');
console.log('2. Vercel account: https://vercel.com/');
console.log('3. GitHub repository (fork this repo)\n');

rl.question('Do you have a Neon database connection string? (y/n): ', (hasDb) => {
  if (hasDb.toLowerCase() === 'y') {
    rl.question('Enter your Neon DATABASE_URL: ', (dbUrl) => {
      setupDatabase(dbUrl);
    });
  } else {
    console.log('\n📝 Please follow these steps:');
    console.log('1. Go to https://console.neon.tech/');
    console.log('2. Create a new project');
    console.log('3. Copy the connection string');
    console.log('4. Run this script again\n');
    rl.close();
  }
});

function setupDatabase(dbUrl) {
  console.log('\n🔧 Setting up database...');
  
  try {
    // Update .env.local
    const fs = require('fs');
    const envContent = `DATABASE_URL="${dbUrl}"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="${generateSecret()}"
NODE_ENV="development"`;
    
    fs.writeFileSync('.env.local', envContent);
    console.log('✅ Created .env.local file');
    
    // Push schema to database
    console.log('📊 Pushing database schema...');
    execSync('npx prisma db push', { stdio: 'inherit' });
    console.log('✅ Database schema created');
    
    // Seed database
    console.log('🌱 Seeding database...');
    execSync('npx prisma db seed', { stdio: 'inherit' });
    console.log('✅ Database seeded with test data');
    
    console.log('\n🎉 Setup complete!');
    console.log('\n📋 Next steps:');
    console.log('1. Run: npm run dev');
    console.log('2. Visit: http://localhost:3000');
    console.log('3. Login with test accounts (see DEPLOYMENT.md)');
    console.log('\n🚀 To deploy to Vercel:');
    console.log('1. Push to GitHub');
    console.log('2. Connect to Vercel');
    console.log('3. Add environment variables');
    console.log('4. Deploy!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  
  rl.close();
}

function generateSecret() {
  return require('crypto').randomBytes(32).toString('base64');
}
