require('dotenv').config();
const express = require('express');
const path = require('path');
const admin = require('firebase-admin');

// Initialize Firebase Admin
let serviceAccount;
try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
        const decoded = Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, 'base64').toString('utf8');
        serviceAccount = JSON.parse(decoded);
    } else if (process.env.FIREBASE_SERVICE_ACCOUNT) {
        // Check if the user accidentally included single quotes around the JSON
        let envVal = process.env.FIREBASE_SERVICE_ACCOUNT;
        if (envVal.startsWith("'") && envVal.endsWith("'")) {
            envVal = envVal.slice(1, -1);
        }
        serviceAccount = JSON.parse(envVal);
    } else {
        throw new Error("FIREBASE_SERVICE_ACCOUNT_BASE64 environment variable is not set!");
    }
    
    // Fix private_key newlines if they are escaped literal "\n" strings (common when passing JSON as env vars)
    if (serviceAccount && serviceAccount.private_key) {
        serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
    }

    if (serviceAccount) {
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount)
        });
    }
} catch (error) {
    console.error("Firebase Initialization Error:", error.message);
    console.error("Please check your FIREBASE_SERVICE_ACCOUNT environment variable in Vercel.");
    // We will let it continue, but Firebase calls will fail gracefully in the API route.
}
// db initialized in routes if needed

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies (sized to allow base64 PDF resume uploads)
app.use(express.json({ limit: '8mb' }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve tamilproject files at /tamilide
// Force .exe downloads (Microsoft Store Package URL + site download button)
app.use('/tamilide', (req, res, next) => {
    if (/\.exe$/i.test(req.path)) {
        const fileName = path.basename(req.path);
        res.setHeader('Content-Type', 'application/octet-stream');
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    }
    next();
}, express.static(path.join(__dirname, 'tamilproject')));

// Setup EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use routes
const routes = require('./routes/index');
const apiRoutes = require('./routes/api');
const pageController = require('./controllers/pageController');

app.use('/', routes);
app.use('/api', apiRoutes);

// Catch-all 404 handler for any unmatched routes
app.use(pageController.render404);

// Start the server (locally)
if (process.env.NODE_ENV !== 'production') {
    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    });
}

// Export for Vercel serverless
module.exports = app;
