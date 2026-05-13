const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const PDFDocument = require('pdfkit');

const app = express();
const PORT = process.env.PORT || 4000;
const DB_PATH = path.join(__dirname, 'data', 'waitlist.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data directory and file exist
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}
if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ entries: [] }, null, 2));
}

// Helper to read DB
const readDB = () => {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (e) {
        return { entries: [] };
    }
};

// Helper to write DB
const writeDB = (data) => {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

// API Routes

// GET Stats
app.get('/api/waitlist/stats', (req, res) => {
    try {
        const db = readDB();
        const totalCount = db.entries.length;
        const cities = [...new Set(db.entries.map(e => (e.city || '').toLowerCase().trim()))];
        const ideasCount = db.entries.filter(e => e.pitch && e.pitch.trim().length > 0).length;

        res.json({
            totalCount,
            citiesCount: cities.length,
            ideasCount
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

// POST Join Waitlist
app.post('/api/waitlist/join', async (req, res) => {
    try {
        console.log('Received Join Request:', req.body);
        const { name, email, userType, organization, city, pitch, source } = req.body;

        // Validation - Ensure ALL details are filled
        if (!name || !email || !userType || !organization || !city || !pitch || !source) {
            return res.status(400).json({ error: 'Please fill in all details to register.' });
        }

        const db = readDB();

        // Duplicate check
        if (db.entries.some(e => e.email.toLowerCase() === email.toLowerCase())) {
            return res.status(400).json({ error: 'Email already on the waitlist' });
        }

        const position = db.entries.length + 1;

        const newEntry = {
            id: uuidv4(),
            name,
            email,
            userType,
            organization,
            city,
            pitch,
            source,
            position,
            joinedAt: new Date().toISOString()
        };

        db.entries.push(newEntry);
        writeDB(db);

        res.json({
            success: true,
            position
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to join waitlist' });
    }
});

// GET Export PDF
app.get('/api/admin/export-pdf', (req, res) => {
    try {
        const db = readDB();
        
        const doc = new PDFDocument({ margin: 50 });
        
        res.setHeader('Content-disposition', 'attachment; filename=foundermit-waitlist.pdf');
        res.setHeader('Content-type', 'application/pdf');
        
        doc.pipe(res);
        
        doc.fontSize(24).font('Helvetica-Bold').text('FounderMitr.in Waitlist', { align: 'center' });
        doc.moveDown(0.5);
        doc.fontSize(10).font('Helvetica').text(`Generated on: ${new Date().toLocaleString()}`, { align: 'center' });
        doc.moveDown(2);
        
        if (db.entries.length === 0) {
            doc.fontSize(12).text('No entries yet.', { align: 'center' });
        } else {
            db.entries.forEach((entry, index) => {
                // Add a new page if getting close to the bottom
                if (doc.y > 700) {
                    doc.addPage();
                }
                
                doc.fontSize(14).font('Helvetica-Bold').text(`#${index + 1} - ${entry.name}`);
                doc.fontSize(10).font('Helvetica');
                doc.text(`Email: ${entry.email}`);
                doc.text(`Role: ${entry.userType}`);
                doc.text(`Organization: ${entry.organization}`);
                doc.text(`City: ${entry.city}`);
                doc.text(`Source: ${entry.source}`);
                doc.text(`Joined: ${new Date(entry.joinedAt).toLocaleString()}`);
                
                doc.moveDown(0.5);
                doc.font('Helvetica-Oblique').text(`Pitch: "${entry.pitch}"`);
                
                doc.moveDown();
                doc.moveTo(doc.page.margins.left, doc.y).lineTo(doc.page.width - doc.page.margins.right, doc.y).strokeColor('#cccccc').stroke();
                doc.moveDown();
            });
        }
        
        doc.end();
        
    } catch (error) {
        console.error(error);
        res.status(500).send('Error generating PDF');
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
