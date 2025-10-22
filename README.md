# Second Brain

A full-stack bookmark manager for saving and organizing links, video timestamps, and important resources in one centralized location. Your personal knowledge hub for curating content from across the web.

## 🚀 Tech Stack

### Frontend
- **React** 19.1.1
- **Vite** (Rolldown) - Fast build tool
- **JavaScript/JSX**

### Backend
- **Node.js** with **Express** 5.1.0
- **JWT** for authentication
- **Bcrypt** for password hashing
- **Zod** for schema validation
- **Axios** for HTTP requests
- **Dotenv** for environment configuration

## 📁 Project Structure

```
Personal projects/
├── Backend/
│   ├── src/
│   │   ├── Authentication/
│   │   ├── Database/
│   │   ├── Middleware/
│   │   ├── Routs/
│   │   └── Index.js
│   ├── package.json
│   └── .env
└── Frontend/
    └── Second_Brain/
        ├── src/
        ├── public/
        ├── index.html
        ├── package.json
        └── vite.config.js
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory with required environment variables:
```env
PORT=3000
JWT_SECRET=your_jwt_secret
DATABASE_URL=your_database_url
```

Start the backend server:
```bash
npm run dev
```

### Frontend Setup

```bash
cd Frontend/Second_Brain
npm install
```

Start the development server:
```bash
npm run dev
```

## 🔧 Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## ✨ Features

- 🔖 **Bookmark Management** - Save and organize links from anywhere on the web
- 🎥 **Video Timestamps** - Store important video moments with timestamps
- 🔐 **User Authentication** - Secure JWT-based authentication
- 🔒 **Password Security** - Bcrypt password hashing
- ✅ **Input Validation** - Zod schema validation for data integrity
- 💾 **Personal Library** - Your centralized knowledge repository
- ⚡ **Fast & Modern UI** - Built with React and Vite

## 📝 License

This project is private.

## 👨‍💻 Author

Sarva
