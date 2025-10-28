const express = require("express");
const cors = require("cors");
const dotenv = require('dotenv');
dotenv.config();

const { connect } = require('./Database/Db');
const AdminRouter = require('./Routs/Admin');
const UserRouter = require('./Routs/User');

const app = express();
const port = process.env.PORT || 3000;

// ================== Middleware =================
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================== Routes =================
app.get("/", (req, res) => {
    res.json({ 
        message: "Backend API Server",
        status: "running",
        endpoints: {
            users: "/users",
            admin: "/admin"
        }
    });
});

app.use("/users", UserRouter);
app.use("/admin", AdminRouter);

// ================== Server Start =================
async function startServer() {
    try {
        // Connect to database
        await connect();
        
        // Start server
        app.listen(port, () => {
            console.log(`✅ Server running at http://localhost:${port}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
