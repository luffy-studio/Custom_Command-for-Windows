const express = require("express");
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const AdminRouter = require('./Routs/Admin'); // ✅ correct import

app.use(express.json());

let users = [];

app.use("/users", (req, res) => {
    res.status(200).json({
        message: 'this is a test message',
        users: users
    });
});

// ✅ properly use router
app.use("/admin", AdminRouter);

app.use("/auth", (req, res) => {
    res.send("Auth route under construction");
});

app.get("/", (req, res) => {
    res.send("<h1>Hello</h1>");
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
