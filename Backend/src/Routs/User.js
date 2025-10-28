const jwt = require("jsonwebtoken");
const dotenv = require('dotenv');
dotenv.config();
const bcrypt = require("bcrypt");
const { z } = require("zod");
const { UserAuth } = require("../Middleware/UserAuth");
const { Router } = require("express");
const User = require('../Models/User');

const UserRouter = Router();

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    console.warn("JWT_SECRET is not defined in environment variables");
}

// ================== zod schemas =================
const UserSignupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8).max(72),
    username: z.string().min(2).optional(),
    firstName: z.string().min(2),
    lastName: z.string().min(2),
});

const UserSigninSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8).max(72),
});

UserRouter.get("/", async (req, res) => {
    return res.json({ message: "User API endpoint" });
});

UserRouter.post("/signup", async(req, res) => {
    try {
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({ error: "Request body must be a valid JSON object" });
        }
        const parsed = UserSignupSchema.safeParse(req.body);
        if (!parsed.success) {
            const errorMessages = parsed.error?.issues?.map(err => ({
                field: err.path.join('.'),
                message: err.message
            })) ;
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: errorMessages
            });
            
        }



        let { email, password, firstName, lastName, username } = parsed.data;
        email = email.toLowerCase().trim();

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ 
            firstName, 
            lastName, 
            email, 
            username, 
            password: hashedPassword 
        });
        await newUser.save();

        return res.status(201).json({ 
            message: "User signup success", 
            userId: newUser._id 
        });
    } catch (error) {
        console.error('User signup error:', error);
        return res.status(400).json({ error: "Internal Server Error" });
    }
});

UserRouter.post("/signin", async (req, res) => {
    try {
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({ error: "Request body must be a valid JSON object" });
        }

        const parsed = UserSigninSchema.safeParse(req.body);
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

        // Find user in database
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: "User not found" });

        // Verify password
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ error: "Invalid password" });

        // Generate JWT token
        const token = jwt.sign(
            { id: user._id.toString(), email: user.email }, 
            JWT_SECRET, 
            { expiresIn: '1h' }
        );
        
        return res.status(200).json({ 
            message: "Signin success", 
            token,
            user: {
                id: user._id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            }
        });
    } catch (error) {
        console.error('User signin error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// ================== Protected Routes (require authentication) =================

// Get current user profile
UserRouter.get("/profile", UserAuth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        return res.status(200).json({ user });
    } catch (error) {
        console.error('Get profile error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Update user profile
UserRouter.put("/profile", UserAuth, async (req, res) => {
    try {
        const { firstName, lastName, username } = req.body;
        
        const updateData = {};
        if (firstName) updateData.firstName = firstName;
        if (lastName) updateData.lastName = lastName;
        if (username) updateData.username = username;
        
        const user = await User.findByIdAndUpdate(
            req.user.id, 
            updateData, 
            { new: true, runValidators: true }
        ).select('-password');
        
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        
        return res.status(200).json({ 
            message: "Profile updated successfully", 
            user 
        });
    } catch (error) {
        console.error('Update profile error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Delete user account
UserRouter.delete("/profile", UserAuth, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.user.id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        return res.status(200).json({ message: "Account deleted successfully" });
    } catch (error) {
        console.error('Delete account error:', error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
});


module.exports = UserRouter;
