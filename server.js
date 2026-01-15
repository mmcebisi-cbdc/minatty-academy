const express = require('express');
const next = require('next');
const mongoose = require('mongoose');
require('dotenv').config(); // Load env vars if managing via dotenv

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const PORT = process.env.PORT || 3000;

app.prepare().then(() => {
    const server = express();

    // Parse JSON bodies
    server.use(express.json());

    // Basic Health Check
    server.get('/api/health', (req, res) => {
        res.json({ status: 'ok', environment: process.env.NODE_ENV });
    });

    // Handle all other routes with Next.js
    server.use((req, res) => {
        return handle(req, res);
    });

    server.listen(PORT, (err) => {
        if (err) throw err;
        console.log(`> Ready on http://localhost:${PORT}`);
    });
});
