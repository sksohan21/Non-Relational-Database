const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serve HTML files

// 1. Connect to MongoDB (Non-Relational Database)
// Make sure MongoDB is running locally on port 27017
mongoose.connect("mongodb://127.0.0.1:27017/myNonRelationalDB")
  .then(() => console.log("Connected to MongoDB (Non-Relational)"))
  .catch(err => console.log(err));

// 2. Define Schema (The "Database" Structure)
// In MongoDB, data is stored in JSON-like documents.
const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String
});

const User = mongoose.model('User', UserSchema);

// --- API ROUTES ---

// CREATE (Post)
app.post('/api/users', async (req, res) => {
    const newUser = new User(req.body);
    try {
        const savedUser = await newUser.save();
        res.json(savedUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ (Get)
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE
app.delete('/api/users/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});