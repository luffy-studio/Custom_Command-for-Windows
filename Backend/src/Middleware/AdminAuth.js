const Jwt = require("jsonwebtoken");

function AdminAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.status(401).json({ error: "No token provided" });

        const token = authHeader.split(' ')[1];
        if (!token) return res.status(401).json({ error: "Malformed token" });

        const decoded = Jwt.verify(token, process.env.JWT_SECRET_ADMIN || process.env.JWT_SECRET);
        req.admin = decoded;
        return next();
    } catch (err) {
        console.error('AdminAuth error:', err);
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}

module.exports = { AdminAuth };
