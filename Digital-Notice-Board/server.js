
const express = require("express");
const cors = require("cors");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const db = require("./server/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

// Test server and database
app.get("/api/test", async (req, res) => {
    try {
        await db.query("SELECT 1");
        res.json({
            message: "Node.js server and MySQL connected successfully!"
        });
    } catch (error) {
        res.status(500).json({ error: "Database connection failed" });
    }
});

// Student registration
app.post("/api/register", async (req, res) => {
    try {
        const {
            name, email, mobile, rollno,
            department, year, source, password
        } = req.body;

        if (!name || !email || !mobile || !rollno ||
            !department || !year || !password) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        await db.execute(
            `INSERT INTO students
            (name, email, mobile, rollno, department,
             year, source, password_hash)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, email, mobile, rollno, department,
             year, source || null, passwordHash]
        );

        res.status(201).json({
            message: "Registration successful!"
        });

    } catch (error) {
        res.status(400).json({
            message: "Registration failed. Email or roll number may already exist."
        });
    }
});

// Student login
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const [users] = await db.execute(
            "SELECT * FROM students WHERE email = ?",
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        const valid = await bcrypt.compare(
            password, user.password_hash
        );

        if (!valid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.json({
            message: "Login successful!",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed"
        });
    }
});

// Authentication middleware
function authenticate(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ message: "Invalid or expired token" });
    }
}

// Admin-only middleware
function adminOnly(req, res, next) {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Admin access required"
        });
    }
    next();
}

// READ: Get all notices
app.get("/api/notices", async (req, res) => {
    try {
        const [notices] = await db.query(
            "SELECT * FROM notices ORDER BY notice_date DESC"
        );
        res.json(notices);
    } catch {
        res.status(500).json({ message: "Unable to fetch notices" });
    }
});

// CREATE: Add notice
app.post("/api/notices", authenticate, adminOnly, async (req, res) => {
    try {
        const { title, description, category, notice_date } = req.body;

        if (!title || !description || !category || !notice_date) {
            return res.status(400).json({
                message: "All notice fields are required"
            });
        }

        const [result] = await db.execute(
            `INSERT INTO notices
            (title, description, category, notice_date)
            VALUES (?, ?, ?, ?)`,
            [title, description, category, notice_date]
        );

        res.status(201).json({
            message: "Notice added successfully",
            id: result.insertId
        });
    } catch {
        res.status(500).json({ message: "Unable to add notice" });
    }
});

// UPDATE: Edit notice
app.put("/api/notices/:id", authenticate, adminOnly, async (req, res) => {
    try {
        const { title, description, category, notice_date } = req.body;

        const [result] = await db.execute(
            `UPDATE notices
             SET title=?, description=?, category=?, notice_date=?
             WHERE id=?`,
            [title, description, category, notice_date, req.params.id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({ message: "Notice not found" });
        }

        res.json({ message: "Notice updated successfully" });
    } catch {
        res.status(500).json({ message: "Unable to update notice" });
    }
});

// DELETE: Delete notice
app.delete("/api/notices/:id", authenticate, adminOnly, async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM notices WHERE id = ?",
            [req.params.id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({ message: "Notice not found" });
        }

        res.json({ message: "Notice deleted successfully" });
    } catch {
        res.status(500).json({ message: "Unable to delete notice" });
    }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
