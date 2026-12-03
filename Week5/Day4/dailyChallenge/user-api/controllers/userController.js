const bcrypt = require("bcrypt");
const userModel = require("../models/userModel.js");

// POST /register
async function register(req, res, next) {
    try {
        const { email, username, password, first_name, last_name } = req.body;

        if (!email || !username || !password) {
            return res.status(400).json({ message: "email, username and password are required" });
        }

        const existing = await userModel.getUserByUsername(username);
        if (existing) {
            return res.status(409).json({ message: "Username already exists" });
        }

        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.createUser(
            { email, username, first_name, last_name },
            hashedPassword
        );

        res.status(201).json({ message: "User registered successfully", user: newUser });
    } catch (error) {
        next(error);
    }
}

// POST /login
async function login(req, res, next) {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "username and password are required" });
        }

        const record = await userModel.getPasswordByUsername(username);
        if (!record) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        // Compare the provided password with the hashed password
        const isMatch = await bcrypt.compare(password, record.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        res.json({ message: "Login successful. Welcome, " + username + "!" });
    } catch (error) {
        next(error);
    }
}

// GET /users
async function getAllUsers(req, res, next) {
    try {
        const users = await userModel.getAllUsers();
        res.json(users);
    } catch (error) {
        next(error);
    }
}

// GET /users/:id
async function getUserById(req, res, next) {
    try {
        const user = await userModel.getUserById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (error) {
        next(error);
    }
}

// PUT /users/:id
async function updateUser(req, res, next) {
    try {
        const { email, username, first_name, last_name } = req.body;

        const updated = await userModel.updateUser(req.params.id, {
            email, username, first_name, last_name
        });

        if (updated.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ message: "User updated", user: updated[0] });
    } catch (error) {
        next(error);
    }
}

module.exports = { register, login, getAllUsers, getUserById, updateUser };