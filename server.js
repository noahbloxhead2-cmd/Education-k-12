const express = require('express');
const Unblocker = require('unblocker');
const cors = require('cors');
const app = express();

// 1. Enable CORS for all origins so your external frontend can communicate with it
app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// 2. Initialize the proxy engine
const unblocker = new Unblocker({ prefix: '/proxy/' });
app.use(unblocker);

// Simple health check endpoint
app.get('/status', (req, res) => {
    res.json({ status: "Proxy backend online and ready." });
});

// 3. Bind to Render's environment port
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Proxy backend is live on port ${PORT}`);
}).on('upgrade', unblocker.onUpgrade);