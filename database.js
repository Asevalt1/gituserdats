const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

const DATABASE_FILE = 'users.json';

// Function to load users from the JSON file
function loadUsers() {
    return JSON.parse(fs.readFileSync(DATABASE_FILE, 'utf8'));
}

app.post('/register', (req, res) => {
    const { username } = req.body;
    let users = loadUsers();

    // 1. CHECK IF USERNAME IS TAKEN
    const exists = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) {
        return res.status(409).json({ status: "taken", message: "Username already exists!" });
    }

    // 2. INCREMENT INDEX AND ADD USER
    const newUser = {
        id: users.length, // The index increases by one automatically
        username: username,
        xp: 0,
        rank: "Unranked"
    };

    users.push(newUser);
    fs.writeFileSync(DATABASE_FILE, JSON.stringify(users, null, 2));

    res.json({ status: "success", data: newUser });
});

app.listen(3000, () => console.log("Userbase API is live!"));
