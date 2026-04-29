const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('./models/User');


const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB connected"))
.catch(err => console.log(err));

// Import Model
const Task = require('./models/Task');

// Test Route
app.get('/', (req, res) => {
    res.send("Server working");
});

// CREATE Task
app.post('/tasks', async (req, res) => {
    const task = new Task({
        title: req.body.title
    });

    await task.save();
    res.json(task);
});

// GET Tasks
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

//Signup API
app.post('/signup', async (req, res) => {
    const { email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
        email,
        password: hashed
    });

    await user.save();
    res.json({ message: "User created" });
});

//Login API
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
        { id: user._id },
        "secret123"
    );

    res.json({ token });
});

//Middleware
const auth = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) return res.status(401).json({ message: "No token" });

    const decoded = jwt.verify(token, "secret123");
    req.user = decoded;

    next();
};

app.post('/tasks', auth, async (req, res) => {
    const task = new Task({
        title: req.body.title,
        userId: req.user.id
    });

    await task.save();
    res.json(task);
});

app.get('/tasks', auth, async (req, res) => {
    const tasks = await Task.find({ userId: req.user.id });
    res.json(tasks);
});

// Start Server
app.listen(process.env.PORT, () => {
    console.log("Server running on port 3000");
});