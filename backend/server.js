const express = require('express');
const app = express();
const port = 3000;

const path = require('path');

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/project.html'));
});


// Middleware to parse JSON and serve static files
app.use(express.json());
app.use(express.static('frontend'));

// Arrays to store posts (temporary, in-memory)
const lostPosts = [];
const foundPosts = [];

// GET posts
app.get('/posts/:type', (req, res) => {
    const { type } = req.params;
    if (type === "lost") return res.json(lostPosts);
    if (type === "found") return res.json(foundPosts);
    res.status(400).json({ message: "Invalid type" });
});

// POST new post
app.post('/posts/:type', (req, res) => {
    const { type } = req.params;
    const { contactInfo, itemDescription } = req.body;

    if (!contactInfo || !itemDescription) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newPost = { contactInfo, itemDescription, date: new Date().toLocaleString() };

    if (type === "lost") {
        lostPosts.push(newPost);
        return res.json({ message: "Lost item post added", posts: lostPosts });
    } else if (type === "found") {
        foundPosts.push(newPost);
        return res.json({ message: "Found item post added", posts: foundPosts });
    } else {
        return res.status(400).json({ message: "Invalid type" });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
