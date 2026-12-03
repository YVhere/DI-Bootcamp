const express = require("express");
const bcrypt = require("bcrypt");
const fs = require("fs/promises");
const path = require("path");

const router = express.Router();

const USERS_FILE = path.join(__dirname, "..", "data", "users.json");

async function readUsers() {
    const content = await fs.readFile(USERS_FILE, "utf8");
    if (content.trim() === "") {
        return [];
    }
    return JSON.parse(content);
}

async function writeUsers(users) {
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
}

// Remove the password before sending a user to the client
function withoutPassword(user) {
    const { password, ...rest } = user;
    return rest;
}

// POST /register
router.post("/register", async (req, res, next) => {
    try {
        const { first_name, last_name, email, username, password } = req.body;

        if (!first_name || !last_name || !email || !username || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const users = await readUsers();

        // Username already exists
        if (users.find((u) => u.username === username)) {
            return res.status(409).json({ message: "Username already exists" });
        }

        // Password already exists (compare with every stored hash)
        for (const user of users) {
            const samePassword = await bcrypt.compare(password, user.password);
            if (samePassword) {
                return res.status(409).json({ message: "Password already exists" });
            }
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
            first_name: first_name,
            last_name: last_name,
            email: email,
            username: username,
            password: hashedPassword
        };

        users.push(newUser);
        await writeUsers(users);

        res.status(201).json({ message: "Hello " + first_name + " Your account is now created!" });
    } catch (error) {
        next(error);
    }
});

// POST /login
router.post("/login", async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        const users = await readUsers();
        const user = users.find((u) => u.username === username);

        if (!user) {
            return res.status(404).json({ message: "Username is not registered" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Wrong password" });
        }

        res.json({ message: "Hi " + username + " welcome back again!" });
    } catch (error) {
        next(error);
    }
});

// GET /users
router.get("/users", async (req, res, next) => {
    try {
        const users = await readUsers();
        res.json(users.map(withoutPassword));
    } catch (error) {
        next(error);
    }
});

// GET /users/:id
router.get("/users/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const users = await readUsers();
        const user = users.find((u) => u.id === id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(withoutPassword(user));
    } catch (error) {
        next(error);
    }
});

// PUT /users/:id
router.put("/users/:id", async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const users = await readUsers();
        const user = users.find((u) => u.id === id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const { first_name, last_name, email, username } = req.body;

        if (username && username !== user.username && users.find((u) => u.username === username)) {
            return res.status(409).json({ message: "Username already exists" });
        }

        if (first_name) user.first_name = first_name;
        if (last_name) user.last_name = last_name;
        if (email) user.email = email;
        if (username) user.username = username;

        await writeUsers(users);
        res.json({ message: "User updated", user: withoutPassword(user) });
    } catch (error) {
        next(error);
    }
});

module.exports = router;