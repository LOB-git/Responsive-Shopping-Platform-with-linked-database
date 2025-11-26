const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const User = require('./models/User'); // Import the User model
const bcrypt = require('bcryptjs'); // Import bcrypt for password hashing
const app = express();
const port = 3000;

// --- MongoDB Connection ---
// Replace 'my-awesome-shop' with your database name
const mongoURI = 'mongodb://localhost:27017/my-awesome-shop';

mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- Middleware ---
// To parse JSON bodies from POST requests (for login/signup)
app.use(express.json());
// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// --- Routes ---
// Route to serve your main index.html file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route to serve the signup.html file
app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

// API route for user signup
app.post('/api/signup', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            // 409 Conflict: The request could not be completed due to a conflict with the current state of the resource.
            return res.status(409).json({ message: 'An account with this email already exists.' });
        }

        // 2. Hash the password
        const salt = await bcrypt.genSalt(10); // Generate a "salt" for hashing
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Create a new user instance
        const newUser = new User({
            email: email,
            password: hashedPassword
        });

        // 4. Save the new user to the database
        await newUser.save();

        // 5. Send a success response
        res.status(201).json({ message: 'Account created successfully! You can now log in.' });

    } catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ message: 'Server error during account creation. Please try again.' });
    }
});

// API route for user login
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find the user by email
        const user = await User.findOne({ email });
        if (!user) {
            // 401 Unauthorized is often used for authentication failures
            return res.status(401).json({ message: 'Invalid credentials. Please try again.' });
        }

        // 2. Compare the provided password with the stored hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials. Please try again.' });
        }

        // 3. Send a success response (in a real app, you'd create a session or JWT here)
        res.status(200).json({ message: 'Login successful!', user: { email: user.email } });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error during login. Please try again.' });
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
