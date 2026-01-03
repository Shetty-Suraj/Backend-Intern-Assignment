# Full Stack Intern Assignment

A scalable REST API with authentication and role-based access control for task management, built with FastAPI and React.

## Features

### Backend (FastAPI)
- ✅ User registration & login with JWT authentication
- ✅ Password hashing with Passlib (bcrypt)
- ✅ Role-based access control (user/admin)
- ✅ CRUD operations for tasks
- ✅ SQLite database (easily swappable to PostgreSQL)
- ✅ Input validation with Pydantic
- ✅ API request logging to `server.log`
- ✅ CORS middleware

### Frontend (React + Vite)
- ✅ User authentication UI
- ✅ Protected dashboard
- ✅ Task CRUD interface
- ✅ JWT token storage in localStorage
- ✅ Responsive design

## Tech Stack

### Backend
- **Python FastAPI**: High-performance async web framework
- **SQLAlchemy**: SQL toolkit and ORM
- **SQLite**: Database (easily swappable to PostgreSQL)
- **PyJWT**: JSON Web Token implementation
- **Passlib**: Password hashing library
- **Pydantic**: Data validation

### Frontend
- **React**: UI library
- **Vite**: Build tool and dev server
- **Axios**: HTTP client for API calls

## Project Structure

```
.
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI application
│   │   ├── core/                # Configuration and security
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   ├── db/                  # Database models and session
│   │   │   ├── models.py
│   │   │   └── session.py
│   │   ├── schemas/             # Pydantic models
│   │   │   ├── user.py
│   │   │   └── task.py
│   │   └── api/                 # API routes
│   │       ├── auth.py
│   │       └── tasks.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
├── server.log                   # API request logs
└── README.md
```

## Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Run the FastAPI server:
```bash
uvicorn app.main:app --reload
```

The API will be available at: http://localhost:8000
- Interactive API docs: http://localhost:8000/docs
- Alternative docs: http://localhost:8000/redoc

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install Node dependencies:
```bash
npm install
```

3. Start the Vite dev server:
```bash
npm run dev
```

The frontend will be available at: http://localhost:5173

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user (Email, Password, Role)
- `POST /auth/login` - Login and get JWT token

### Tasks (Protected Routes)
- `GET /tasks` - List tasks (User sees own tasks, Admin sees all)
- `POST /tasks` - Create new task
- `DELETE /tasks/{id}` - Delete task (owner or admin only)

## User Roles

- **user**: Can view/create/delete their own tasks
- **admin**: Can view all tasks, create/delete any task

## Database Schema

### User Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email VARCHAR UNIQUE NOT NULL,
    password_hash VARCHAR NOT NULL,
    role VARCHAR DEFAULT 'user',
    created_at DATETIME
);
```

### Task Table
```sql
CREATE TABLE tasks (
    id INTEGER PRIMARY KEY,
    title VARCHAR NOT NULL,
    description TEXT,
    user_id INTEGER NOT NULL,
    created_at DATETIME,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## Logging

All API requests are logged to `server.log` with the following format:
```
2024-01-02 10:15:30 - INFO - Registration attempt for email: user@example.com
2024-01-02 10:15:35 - INFO - User registered successfully: user@example.com
```

## Usage Examples

### Register a new user
```bash
curl -X POST "http://localhost:8000/auth/register" \
     -H "Content-Type: application/json" \
     -d '{"email": "user@example.com", "password": "password123", "role": "user"}'
```

### Login
```bash
curl -X POST "http://localhost:8000/auth/login" \
     -H "Content-Type: application/json" \
     -d '{"email": "user@example.com", "password": "password123"}'
```

### Get tasks (with JWT token)
```bash
curl -X GET "http://localhost:8000/tasks" \
     -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Environment Variables

Create a `.env` file in the backend directory:
```env
DATABASE_URL=sqlite:///./app.db
SECRET_KEY=your-secret-key-change-in-production
```

## Scalability Notes

- **Database**: Easily switch to PostgreSQL by changing DATABASE_URL
- **Async**: FastAPI supports async operations for high concurrency
- **Logging**: Centralized logging for monitoring and debugging
- **Modular**: Clean separation of concerns for easy maintenance

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes.
