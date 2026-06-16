const express = require('express');
const QRCode = require('qrcode');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));

// Route
app.post('/generate', async (req, res) => {
    const { text, size } = req.body;

    if (!text) {
        return res.json({ error: "No text provided" });
    }

    try {
        const qr = await QRCode.toDataURL(text, {
            width: parseInt(size) || 300
        });
        res.json({ qr });
    } catch (err) {
        res.json({ error: "Error generating QR" });
    }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});