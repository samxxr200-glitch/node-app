const express = require('express');
const app = express();

app.use(express.json());

// Sample routes for testing
app.get('/api/users', (req, res) => {
    res.json([{ id: 1, name: 'John Doe' }, { id: 2, name: 'Jane Smith' }]);
});

app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    res.status(201).json({ id: 3, name, email });
});

app.get('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    if (userId === 1) {
        res.json({ id: 1, name: 'John Doe', email: 'john@example.com' });
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

module.exports = app;