const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('frontend'));

// Serve static files from frontend directory
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// API endpoint to handle contact form submissions
app.post('/api/contact', (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        // Validate required fields
        if (!name || !email || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }
        
        // Create contact data object
        const contactData = {
            id: Date.now(),
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
            timestamp: new Date().toISOString()
        };
        
        // Read existing contacts or create new array
        let contacts = [];
        const contactsFile = path.join(__dirname, 'contacts.json');
        
        if (fs.existsSync(contactsFile)) {
            const data = fs.readFileSync(contactsFile, 'utf8');
            contacts = JSON.parse(data);
        }
        
        // Add new contact
        contacts.push(contactData);
        
        // Write to file
        fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));
        
        res.json({ 
            success: true, 
            message: 'Thank you for your message! I\'ll get back to you soon.' 
        });
        
    } catch (error) {
        console.error('Error saving contact:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error. Please try again later.' 
        });
    }
});

// API endpoint to get all contacts (for admin purposes)
app.get('/api/contacts', (req, res) => {
    try {
        const contactsFile = path.join(__dirname, 'contacts.json');
        
        if (fs.existsSync(contactsFile)) {
            const data = fs.readFileSync(contactsFile, 'utf8');
            const contacts = JSON.parse(data);
            res.json({ success: true, contacts });
        } else {
            res.json({ success: true, contacts: [] });
        }
    } catch (error) {
        console.error('Error reading contacts:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Portfolio website is live!');
});
