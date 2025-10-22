const Jwt = require("jsonwebtoken");
const bcrypt = require('bcrypt');
const { z } = require('zod');
const AdminAuth = require('../Middleware/AdminAuth');
const { Router } = require("express");

const AdminRouter = Router();
let users = [];

const JWT_SECRET = process.env.JWT_SECRET_ADMIN || "defaultsecret";

// ================== zod schemas =================
const adminSignupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    firstName: z.string().min(2),
    lastName: z.string().min(2),
});

const adminSigninSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

// ================== Routes =================

AdminRouter.post("/signup", async (req, res) => {
    try {
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({ error: "Request body must be a valid JSON object" });
        }

        const parsed = adminSignupSchema.safeParse(req.body);

        if (!parsed.success) {
            const errorMessages = parsed.error?.errors?.map(err => ({
                field: err.path.join('.'),
                message: err.message
            })) || [{ message: "Invalid input" }];

            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: errorMessages
            });
        }

        let { email, password, firstName, lastName } = parsed.data;
        email = email.toLowerCase().trim();

        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        users.push({ firstName, lastName, email, password: hashedPassword });

        return res.status(201).json({ message: "User signup success" });
    } catch (error) {
        console.error("Admin Signup Error:", error.message);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

AdminRouter.post("/signin", async (req, res) => {
    try {
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({ error: "Request body must be a valid JSON object" });
        }

        const parsed = adminSigninSchema.safeParse(req.body);

        if (!parsed.success) {
            const errorMessages = parsed.error?.errors?.map(err => ({
                field: err.path.join('.'),
                message: err.message
            })) || [{ message: "Invalid input" }];

            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: errorMessages
            });
        }

        let { email, password } = parsed.data;
        email = email.toLowerCase().trim();

        const user = users.find(u => u.email === email);
        if (!user) return res.status(400).json({ error: "User not found" });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ error: "Invalid password" });

        const token = Jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });
        return res.status(200).json({ message: "Signin success", token });
    } catch (error) {
        console.error("Admin Signin Error:", error.message);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

AdminRouter.post("/all", async (req, res) => {
    res.status(200).json({ message: "All admins route", users });
});

AdminRouter.get("/", async (req, res) => {
    res.send("This is admin route");
});

module.exports = AdminRouter;
