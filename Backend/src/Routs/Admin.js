const Jwt = require("jsonwebtoken");
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const { z } = require('zod');
const { AdminAuth } = require('../Middleware/AdminAuth');
const { Router } = require("express");
const Admin = require('../Models/Admin');
const User = require('../Models/User');

const AdminRouter = Router();

const JWT_SECRET = process.env.JWT_SECRET_ADMIN || process.env.JWT_SECRET;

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
            const errorMessages = parsed.error?.issues?.map(err => ({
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

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({ error: "Admin already exists" });
        }

        // Hash password and create admin
        const hashedPassword = await bcrypt.hash(password, 10);
        const newAdmin = new Admin({ 
            firstName, 
            lastName, 
            email, 
            password: hashedPassword,
            role: 'admin'
        });
        await newAdmin.save();

        return res.status(201).json({ 
            message: "Admin signup success",
            adminId: newAdmin._id 
        });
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
            const errorMessages = parsed.error?.issues?.map(err => ({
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

        // Find admin in database
        const admin = await Admin.findOne({ email });
        if (!admin) return res.status(400).json({ error: "Admin not found" });

        // Verify password
        const validPassword = await bcrypt.compare(password, admin.password);
        if (!validPassword) return res.status(400).json({ error: "Invalid password" });

        // Generate JWT token
        const token = Jwt.sign(
            { id: admin._id.toString(), email: admin.email, role: admin.role }, 
            JWT_SECRET, 
            { expiresIn: "1h" }
        );
        
        return res.status(200).json({ 
            message: "Admin signin success", 
            token,
            admin: {
                id: admin._id,
                email: admin.email,
                firstName: admin.firstName,
                lastName: admin.lastName,
                role: admin.role
            }
        });
    } catch (error) {
        console.error("Admin Signin Error:", error.message);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// ================== Protected Routes (require admin authentication) =================

// Get all users (admin only)
AdminRouter.get("/users", AdminAuth, async (req, res) => {
    try {
        const users = await User.find().select('-password');
        return res.status(200).json({ 
            message: "All users retrieved", 
            count: users.length,
            users 
        });
    } catch (error) {
        console.error('Get all users error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Get all admins (admin only)
AdminRouter.get("/all", AdminAuth, async (req, res) => {
    try {
        const admins = await Admin.find().select('-password');
        return res.status(200).json({ 
            message: "All admins retrieved", 
            count: admins.length,
            admins 
        });
    } catch (error) {
        console.error('Get all admins error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Get specific user by ID (admin only)
AdminRouter.get("/users/:userId", AdminAuth, async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).select('-password');
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        return res.status(200).json({ user });
    } catch (error) {
        console.error('Get user error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Delete user by ID (admin only)
AdminRouter.delete("/users/:userId", AdminAuth, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.userId);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        return res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error('Delete user error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Get admin profile
AdminRouter.get("/profile", AdminAuth, async (req, res) => {
    try {
        const admin = await Admin.findById(req.admin.id).select('-password');
        if (!admin) {
            return res.status(404).json({ error: "Admin not found" });
        }
        return res.status(200).json({ admin });
    } catch (error) {
        console.error('Get admin profile error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

AdminRouter.get("/", async (req, res) => {
    res.json({ message: "Admin API endpoint" });
});

module.exports = AdminRouter;
