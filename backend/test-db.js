const mysql = require('mysql2/promise');
require('dotenv').config();

async function testConnection() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('✅ Database connected successfully');
    
    // Check if users table exists
    const [tables] = await connection.execute('SHOW TABLES');
    console.log('📋 Tables in database:', tables.map(t => Object.values(t)[0]));
    
    // Check if admin user exists
    const [users] = await connection.execute('SELECT username, role FROM users');
    console.log('👥 Users in database:', users);
    
    await connection.end();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
}

testConnection();