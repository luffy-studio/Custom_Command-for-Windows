const Jwt = require("jsonwebtoken");

function AdminAuth(req , res , next){
    try {
        const token = req.headers.authorization;
        if(!token){
            res.status(400).json({error : "❌ No token provided " })
        }
        const decoded = Jwt.verify(token , process.env.JWT_secrate)
    } catch (err) {
        console.log('error : ', err);
        res.status(400).json({error : "❌ Invalid or expired token" })
        
    }
}