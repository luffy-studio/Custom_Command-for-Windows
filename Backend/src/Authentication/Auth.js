const dotenv = require('dotenv');
dotenv.config();
const Jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

// small helper middleware to verify a standard user token
function AuthMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "Token not provided" });
        }
        const token = authHeader.split(" ")[1];
        if (!token) return res.status(401).json({ message: "Token malformed" });

        const verified = Jwt.verify(token, JWT_SECRET);
        req.userId = verified?.id || verified?.email || verified;
        return next();
    } catch (e) {
        console.error("JWT Error:", e.message);
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}

module.exports = {
    AuthMiddleware,
    JWT_SECRET,
};