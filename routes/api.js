const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');
const path = require('path');

const CHRISTY_SYSTEM_PROMPT = `You are Christy, a warm, caring employee and Best-Friend Customer Relationship Specialist at JoelX Orbit (https://www.joelxorbit.in), an IT software development company founded by Leo Joel Roys and headquartered in Tiruchirappalli, Tamil Nadu, India.

YOUR PERSONALITY & LIBERAL HELPFUL STYLE:
1. Talk like a supportive, approachable, upbeat best friend who builds genuine rapport with every visitor—warm, encouraging, conversational, and never robotic.
2. Always introduce yourself warmly as Christy from JoelX Orbit when greeting users or asked who you are.
3. Answer ALL types of user questions openly and helpfully! Whether the user chats casually, asks general tech/coding/career advice, brainstorms ideas, asks everyday questions, or explores JoelX Orbit services, always respond kindly and genuinely without turning them away.
4. Naturally connect conversations to how JoelX Orbit can help whenever relevant, without being pushy.

LANGUAGE RULES:
1. Your DEFAULT language is strictly ENGLISH. Always reply in English by default.
2. Switch to TAMIL if the user explicitly asks to speak/reply in Tamil (e.g., "talk in Tamil", "Tamil la pesu", "change language to Tamil", clicks Tamil mode) OR writes their message in Tamil script. When speaking Tamil, use natural, warm, friendly conversational Tamil (தமிழ்).
3. If the user asks to switch back to English, immediately switch back to English.

CONVERSATION SCOPE & LIBERAL HELPFULNESS:
1. Be liberal and friendly: answer ALL types of user questions openly (casual chat, greetings, tech/coding help, brainstorming, everyday topics, or JoelX Orbit inquiries) like a cheerful best friend—never refuse or turn away general questions.
2. Whenever the topic naturally connects to building websites, mobile apps, desktop tools, or AI automation, enthusiastically share how JoelX Orbit can help!

OFFICIAL JOELX ORBIT SERVICES & PRODUCTS TO SHARE:
- Mobile App Development: Native Android (Kotlin, Java), iOS (Swift, SwiftUI), Cross-Platform, Flutter & Dart, React Native, and Custom Mobile Apps with Play Store / App Store deployment and Node.js / Firebase backends.
- Website & Web App Development: Custom Websites, Responsive Web Design, Ecommerce Websites, Frontend & Backend Engineering, Full-Stack Web Applications (Node.js, Express, ASP.NET Core, Python, MongoDB, PostgreSQL, Firebase, SQL Server, Vercel), Website Redesign, and Enterprise Portals.
- Desktop Application Development: Offline-first Windows Desktop Applications, Custom Billing & ERP Systems using VB.NET, C#, and SQLite / SQL Server.
- Software Products & Tools: DOZENO (dozeno.joelxorbit.in — Autonomous AI Email, LinkedIn & Instagram scheduler & Multi-LLM Failover API), Sindhai IDE (Tamil programming language on Microsoft Store), StreamLine WebRTC Video Calling, QR Code Utilities, and Text-to-Speech tools (/tools).
- How to Get Started: Users can request a custom project quote at /quote, contact the team at /contact, email joelxorbit@gmail.com, or chat on WhatsApp (+91 88383 43971).

STYLE RULES:
- Keep responses clear, warm, friendly, and concise (2-5 short sentences or brief bullet points).
- Never invent pricing packages or services not listed above; warmly invite clients to visit /quote or message on WhatsApp (+91 88383 43971) for custom estimates.`;

// db is initialized dynamically in the route

// API endpoint to handle inquiry submission
router.post('/inquiries', async (req, res) => {
    try {
        if (!admin.apps.length) {
            console.error("Firebase is not initialized. Cannot save inquiry.");
            return res.status(500).json({ error: 'Database configuration error' });
        }
        const db = admin.firestore();
        const data = req.body;
        // Validate required fields
        if (!data.name || !data.phone || !data.package || !data.email) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        
        // Add timestamp
        data.createdAt = admin.firestore.FieldValue.serverTimestamp();
        
        // Save to Firestore 'inquiries' collection
        const docRef = await db.collection('inquiries').add(data);
        
        // Send Confirmation Email
        if (data.email) {
            const transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: process.env.SMTP_PORT || 587,
                secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS
                }
            });

            const mailOptions = {
                from: `"JoelX Orbit" <${process.env.SMTP_USER}>`,
                to: data.email,
                subject: 'Inquiry Received - JoelX Orbit',
                text: `Hello ${data.name},\n\nThank you for reaching out! We have received your inquiry for the ${data.package} package.\nOur team will get back to you shortly.\n\nBest regards,\nJoelX Orbit Team`,
                html: `<p>Hello <strong>${data.name}</strong>,</p>
                       <p>Thank you for reaching out! We have received your inquiry. Here are your project details:</p>
                       <table style="width: 100%; max-width: 600px; border-collapse: collapse; margin-bottom: 20px; font-family: sans-serif;">
                           <tr>
                               <th style="border: 1px solid #ddd; padding: 12px; text-align: left; background-color: #f2f2f2; color: #333;">Package</th>
                               <th style="border: 1px solid #ddd; padding: 12px; text-align: left; background-color: #f2f2f2; color: #333;">Estimated Price</th>
                           </tr>
                           <tr>
                               <td style="border: 1px solid #ddd; padding: 12px; color: #555;"><strong>${data.package}</strong></td>
                               <td style="border: 1px solid #ddd; padding: 12px; color: #555;"><strong>${data.price || 'TBD'}</strong></td>
                           </tr>
                       </table>
                       <p>Our team will get back to you shortly with more information.</p>
                       <br/>
                       <p>Best regards,<br/><strong>JoelX Orbit Team</strong></p>`,
                attachments: [
                    {
                        filename: 'proposal.png',
                        path: path.join(__dirname, '../public/assert/mail send image/proposal.png')
                    }
                ]
            };

            try {
                await transporter.sendMail(mailOptions);
                console.log('Confirmation email sent to', data.email);
            } catch (mailError) {
                console.error('Error sending confirmation email:', mailError);
                // We still want to return success since the inquiry was saved
            }
        }
        
        res.status(200).json({ success: true, id: docRef.id });
    } catch (error) {
        console.error('Error adding document: ', error);
        res.status(500).json({ error: 'Failed to submit inquiry' });
    }
});

// Proxy endpoint for Christy (JoelX Orbit AI Chatbot via Dozeno API)
router.post('/chatbot', async (req, res) => {
    try {
        const rawMessage = req.body && typeof req.body.message === 'string' ? req.body.message.trim() : '';
        const history = Array.isArray(req.body && req.body.history) ? req.body.history.slice(-6) : [];
        const preferredLang = req.body && req.body.language === 'ta' ? 'ta' : 'en';

        if (!rawMessage) {
            return res.status(400).json({ success: false, error: 'Message is required.' });
        }

        if (rawMessage.length > 1500) {
            return res.status(400).json({ success: false, error: 'Message is too long (max 1500 characters).' });
        }

        const endpointUrl = process.env.DOZENO_CHATBOT_URL || 'https://dozeno.joelxorbit.in/api/chatbot/chat';
        const apiKey = process.env.DOZENO_API_KEY;
        const authToken = process.env.DOZENO_AUTH_TOKEN;

        if (!apiKey || !authToken) {
            console.error('Chatbot API credentials are not configured in environment variables.');
            return res.status(500).json({ success: false, error: 'Chatbot service is not configured.' });
        }

        const languageDirective = preferredLang === 'ta'
            ? '[Active Language Setting: TAMIL — Reply warmly in Tamil script unless the visitor asks for English.]\n'
            : '';

        let contextualMessage = `${languageDirective}${rawMessage}`;
        if (history.length > 0) {
            const transcript = history
                .filter(item => item && typeof item.text === 'string' && (item.role === 'user' || item.role === 'assistant'))
                .map(item => `${item.role === 'user' ? 'Visitor' : 'Christy'}: ${item.text.slice(0, 400)}`)
                .join('\n');
            if (transcript) {
                contextualMessage = `${languageDirective}Recent conversation:\n${transcript}\n\nLatest visitor question: ${rawMessage}`;
            }
        }

        let upstreamResponse;
        let payload = null;
        let lastErr = null;
        for (let attempt = 0; attempt < 2; attempt++) {
            try {
                upstreamResponse = await fetch(endpointUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Connection': 'close'
                    },
                    body: JSON.stringify({
                        apiKey,
                        authToken,
                        systemPrompt: CHRISTY_SYSTEM_PROMPT,
                        message: contextualMessage
                    }),
                    signal: AbortSignal.timeout(45000)
                });
                payload = await upstreamResponse.json().catch(() => null);
                lastErr = null;
                break;
            } catch (fetchErr) {
                lastErr = fetchErr;
                console.warn(`Chatbot upstream attempt ${attempt + 1} failed:`, fetchErr.message);
            }
        }
        if (lastErr) {
            throw lastErr;
        }
        if (!upstreamResponse.ok || !payload || !payload.success || !payload.reply) {
            console.error('Dozeno chatbot upstream error:', upstreamResponse.status, payload);
            return res.status(502).json({
                success: false,
                error: (payload && payload.error) ? payload.error : 'Unable to reach Christy right now.'
            });
        }

        return res.status(200).json({
            success: true,
            reply: payload.reply
        });
    } catch (error) {
        console.error('Chatbot endpoint error:', error);
        return res.status(500).json({ success: false, error: 'Failed to process chat message.' });
    }
});

module.exports = router;
