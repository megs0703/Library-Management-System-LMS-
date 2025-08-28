# Library Management System (LMS)

A complete Library Management System built with React (TypeScript) frontend and Node.js backend with MySQL database.

## Features

### Core Features
- **Book Management**: Add, update, delete, and search books
- **Member Management**: Register and manage students, staff, or faculty
- **Issue/Return System**: Librarian issues and returns books with automatic fine calculation
- **Catalog/Search**: Search books by title, author, or category
- **Fines & Reports**: Fine calculation for late returns and overdue book tracking

### Role-Based Access
- **Admin**: Full control - manage users, books, and system settings
- **Librarian**: Manage books, issue/return books, track fines
- **Student**: Search & view book catalog, see issued books and history

## Technology Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MySQL
- **Authentication**: JWT with bcrypt password hashing

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### 1. Clone and Install Dependencies
```bash
git clone <repository-url>
cd Library-Management-System-LMS-
npm run install-all
```

### 2. Database Setup
1. Create MySQL database:
```sql
CREATE DATABASE library_management;
```

2. Import the schema:
```bash
mysql -u root -p library_management < database/schema.sql
```

### 3. Environment Configuration
Update `backend/.env` with your database credentials:
```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=library_management
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 4. Run the Application
```bash
# Run both frontend and backend
npm run dev

# Or run separately:
# Backend only
npm run server

# Frontend only
npm run client
```

## Default Login Credentials
- **Username**: admin
- **Password**: password
- **Role**: Admin

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Books
- `GET /api/books` - Get all books
- `GET /api/books/search?q=query` - Search books
- `POST /api/books` - Add new book (Admin/Librarian)
- `PUT /api/books/:id` - Update book (Admin/Librarian)
- `DELETE /api/books/:id` - Delete book (Admin/Librarian)

### Members
- `GET /api/members` - Get all members (Admin/Librarian)
- `POST /api/members` - Add new member (Admin/Librarian)
- `PUT /api/members/:id` - Update member (Admin/Librarian)
- `DELETE /api/members/:id` - Delete member (Admin only)

### Transactions
- `POST /api/transactions/issue` - Issue book (Admin/Librarian)
- `POST /api/transactions/return` - Return book (Admin/Librarian)
- `GET /api/transactions/active` - Get active transactions (Admin/Librarian)
- `GET /api/transactions/overdue` - Get overdue books (Admin/Librarian)

## Database Schema

### Users Table
- user_id (PK), username, password, role (Admin, Librarian, Student)

### Books Table
- book_id (PK), title, author, isbn, category, status (available/issued)

### Members Table
- member_id (PK), name, email, phone, membership_type

### Transactions Table
- transaction_id (PK), book_id (FK), member_id (FK), issued_by (FK), issue_date, return_date, fine

## Project Structure
```
Library-Management-System-LMS-/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   └── public/
├── database/
│   └── schema.sql
└── README.md
```

## Usage

1. **Login** with admin credentials
2. **Add Books** to the library catalog
3. **Register Members** (students, staff, faculty)
4. **Issue Books** to members
5. **Track Returns** and manage fines
6. **Search & Browse** the book catalog

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.