const Jwt = require("jsonwebtoken");

function UserAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.status(401).json({ error: "No token provided" });

        const token = authHeader.split(" ")[1];
        if (!token) return res.status(401).json({ error: "Malformed token" });

        const decoded = Jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        return next();
    } catch (error) {
        console.error('UserAuth error:', error.message);
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}

module.exports = { UserAuth };