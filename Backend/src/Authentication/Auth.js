require('dotenv').config({path: __dirname + './env'});
const Jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

// testing the jwt secret 

console.log( 'JWT_SECRET:', JWT_SECRET);

function AuthMiddleware(req , res , next){
    try {
        const Autheadders = req.headers.Authorization;
        if(!Autheadders){
            return res.status(400).json({ message : "token not found"})
        }
        const token = Autheadders.split(" ")[1];
        const verify = Jwt.verify(token, JWT_SECRET);
        req.userId = verify.id    ;
        next();
    }catch(e){
        console.error("JWT Error:", e.message);
        res.status(401).json({ error: "Invalid or expired token" });
    }
}

module.exports = {
    AuthMiddleware,
    JWT_SECRET
}