# Quick Setup Guide

## 1. Database Setup (Required)

### Install MySQL (if not installed):
- Download from: https://dev.mysql.com/downloads/mysql/
- Or use XAMPP: https://www.apachefriends.org/

### Create Database:
```sql
CREATE DATABASE library_management;
```

### Import Schema:
```bash
mysql -u root -p library_management < database/schema.sql
```

Or manually run the SQL from `database/schema.sql` in your MySQL client.

## 2. Configure Environment

Update `backend/.env` with your MySQL credentials:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=library_management
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

## 3. Run the Application

### Option 1: Run both frontend and backend together
```bash
npm run dev
```

### Option 2: Run separately
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend  
npm run client
```

## 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 5. Default Login
- Username: admin
- Password: password

## Troubleshooting

If you get database connection errors:
1. Make sure MySQL is running
2. Check your credentials in backend/.env
3. Ensure the database exists and schema is imported