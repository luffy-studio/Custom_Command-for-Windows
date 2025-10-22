const Jwt = require("jsonwebtoken");

function userAuth(req , res , next ){
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if(!token){
            res.status(400).json({error : "❌ No token provided"  })
        }
        const decoded =  Jwt.verify(token , process.env.JWT_SECRET);
        req.user = decoded;
        next()
        
    } catch (error) {
        console.log('error' + error.message)
        res.status(400).json({error : "❌ Invalid or expired token" })
    }
}