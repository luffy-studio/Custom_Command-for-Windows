# Backend API - User & Admin Authentication

A complete backend API built with Node.js, Express, and MongoDB featuring user and admin authentication with JWT tokens.

## Features

- ✅ User authentication (signup, signin)
- ✅ Admin authentication (signup, signin)
- ✅ JWT-based authorization
- ✅ Password hashing with bcrypt
- ✅ MongoDB database integration
- ✅ Input validation with Zod
- ✅ Protected routes with middleware
- ✅ CORS support
- ✅ RESTful API design

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Zod** - Schema validation
- **CORS** - Cross-origin resource sharing

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/your_database_name
   JWT_SECRET=your_jwt_secret_key_here
   JWT_SECRET_ADMIN=your_admin_jwt_secret_key_here
   CORS_ORIGIN=*
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

5. **Run the server**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start at `http://localhost:3000`

## API Endpoints

### General

- `GET /` - API status and available endpoints

### User Routes (`/users`)

#### Public Routes

- **POST `/users/signup`** - Create new user account
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe",
    "username": "johndoe" // optional
  }
  ```

- **POST `/users/signin`** - User login
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
  Response includes JWT token and user data.

#### Protected Routes (Require Authentication)

Add header: `Authorization: Bearer <token>`

- **GET `/users/profile`** - Get current user profile
- **PUT `/users/profile`** - Update user profile
  ```json
  {
    "firstName": "Jane",
    "lastName": "Smith",
    "username": "janesmith"
  }
  ```
- **DELETE `/users/profile`** - Delete user account

### Admin Routes (`/admin`)

#### Public Routes

- **POST `/admin/signup`** - Create new admin account
  ```json
  {
    "email": "admin@example.com",
    "password": "adminpass123",
    "firstName": "Admin",
    "lastName": "User"
  }
  ```

- **POST `/admin/signin`** - Admin login
  ```json
  {
    "email": "admin@example.com",
    "password": "adminpass123"
  }
  ```
  Response includes JWT token and admin data.

#### Protected Routes (Require Admin Authentication)

Add header: `Authorization: Bearer <admin-token>`

- **GET `/admin/profile`** - Get current admin profile
- **GET `/admin/all`** - Get all admins
- **GET `/admin/users`** - Get all users
- **GET `/admin/users/:userId`** - Get specific user by ID
- **DELETE `/admin/users/:userId`** - Delete user by ID

## Authentication

### User Authentication
- Uses `JWT_SECRET` for token generation
- Token expires in 1 hour
- Middleware: `UserAuth`

### Admin Authentication
- Uses `JWT_SECRET_ADMIN` (falls back to `JWT_SECRET`)
- Token expires in 1 hour
- Middleware: `AdminAuth`

## Database Models

### User Model
```javascript
{
  firstName: String (required, min: 2)
  lastName: String (required, min: 2)
  email: String (required, unique, lowercase)
  username: String (optional, min: 2)
  password: String (required, hashed)
  createdAt: Date
  updatedAt: Date
}
```

### Admin Model
```javascript
{
  firstName: String (required, min: 2)
  lastName: String (required, min: 2)
  email: String (required, unique, lowercase)
  password: String (required, hashed)
  role: String (default: 'admin', enum: ['admin', 'superadmin'])
  createdAt: Date
  updatedAt: Date
}
```

## Project Structure

```
backend/
├── src/
│   ├── Authentication/
│   │   └── Auth.js           # JWT authentication helpers
│   ├── Database/
│   │   └── Db.js             # MongoDB connection
│   ├── Middleware/
│   │   ├── AdminAuth.js      # Admin authentication middleware
│   │   └── UserAuth.js       # User authentication middleware
│   ├── Models/
│   │   ├── Admin.js          # Admin Mongoose model
│   │   └── User.js           # User Mongoose model
│   ├── Routs/
│   │   ├── Admin.js          # Admin routes
│   │   └── User.js           # User routes
│   └── Index.js              # Main application entry
├── .env.example              # Environment variables template
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors, user exists, etc.)
- `401` - Unauthorized (invalid/missing token)
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- ✅ Password hashing with bcrypt (10 salt rounds)
- ✅ JWT token expiration (1 hour)
- ✅ Input validation with Zod
- ✅ Mongoose schema validation
- ✅ Email normalization (lowercase, trim)
- ✅ Protected routes with authentication middleware
- ✅ Passwords excluded from query results

## Development

```bash
# Install dependencies
npm install

# Run in development mode (auto-reload)
npm run dev

# Run in production mode
npm start
```

## Testing the API

You can test the API using tools like:
- **Postman** - Import endpoints and test
- **cURL** - Command line testing
- **Thunder Client** (VS Code extension)
- **Insomnia** - REST client

### Example cURL Commands

**User Signup:**
```bash
curl -X POST http://localhost:3000/users/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"password123","firstName":"John","lastName":"Doe"}'
```

**User Signin:**
```bash
curl -X POST http://localhost:3000/users/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"password123"}'
```

**Get User Profile (with token):**
```bash
curl -X GET http://localhost:3000/users/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Future Enhancements

- [ ] Email verification
- [ ] Password reset functionality
- [ ] Rate limiting
- [ ] Refresh tokens
- [ ] Role-based permissions
- [ ] API documentation with Swagger
- [ ] Unit and integration tests
- [ ] Logging system
- [ ] File upload support

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
