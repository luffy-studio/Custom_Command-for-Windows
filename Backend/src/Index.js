const express = require("express");
const cors = require("cors");
const dotenv = require('dotenv');
dotenv.config();
const multer = require('multer');

const upload = multer({ dest: 'uploads/' });



const { connect } = require('./Database/Db');
const AdminRouter = require('./Routs/Admin');
const UserRouter = require('./Routs/User');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));
app.use(cors({
    origin: process.env.CORS_ORIGIN ,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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

app.post("/upload", upload.single("file"),(req, res) => {
    res.send({ message: "Upload endpoint" });
    console.log(req.body);
    console.log(req.file);
});

app.get("/upload", (req, res) => {
    res.send("Upload endpoint");
});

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
