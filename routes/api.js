const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');
const path = require('path');

const INTERNSHIP_DOMAINS = [
    'Web Development (Node.js, Firebase, Vercel, MongoDB)',
    'Mobile App Development (Flutter, Firebase, Backend Setup Node.js)',
    'Desktop Application (VB.NET, SQLite)'
];

const MAX_RESUME_BYTES = 3 * 1024 * 1024;

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function sanitizePdfFilename(fileName) {
    const base = path.basename(String(fileName || 'resume.pdf')).replace(/[^a-zA-Z0-9._-]/g, '_');
    return base.toLowerCase().endsWith('.pdf') ? base : `${base}.pdf`;
}

function createMailTransporter() {
    return nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
}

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

// API endpoint to handle Free Internship application submission + PDF resume confirmation email
router.post('/internships/apply', async (req, res) => {
    try {
        const {
            fullName,
            domain,
            education,
            skills,
            gender,
            email,
            contactNumber,
            resumeFileName,
            resumeBase64
        } = req.body || {};

        if (!fullName || !domain || !education || !skills || !gender || !email || !contactNumber || !resumeBase64) {
            return res.status(400).json({ error: 'All internship fields including your PDF resume are required.' });
        }

        const cleanName = String(fullName).trim();
        const cleanDomain = String(domain).trim();
        const cleanEducation = String(education).trim();
        const cleanSkills = String(skills).trim();
        const cleanGender = String(gender).trim();
        const cleanEmail = String(email).trim();
        const cleanContact = String(contactNumber).trim();

        if (!INTERNSHIP_DOMAINS.includes(cleanDomain)) {
            return res.status(400).json({ error: 'Please select a valid internship domain.' });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({ error: 'Please enter a valid email address.' });
        }

        const rawBase64 = String(resumeBase64).replace(/^data:application\/pdf(?:;[^,]*)?;base64,/i, '').trim();
        const pdfBuffer = Buffer.from(rawBase64, 'base64');

        if (!pdfBuffer.length || pdfBuffer.length > MAX_RESUME_BYTES) {
            return res.status(400).json({ error: 'Resume PDF must be non-empty and 3 MB or smaller.' });
        }

        if (pdfBuffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
            return res.status(400).json({ error: 'Uploaded file is not a valid PDF document.' });
        }

        const safeResumeName = sanitizePdfFilename(resumeFileName);

        let applicationId = `LOCAL-${Date.now()}`;
        if (admin.apps.length) {
            const db = admin.firestore();
            const docRef = await db.collection('internship_applications').add({
                fullName: cleanName,
                domain: cleanDomain,
                programFee: 'Free (Project Included)',
                education: cleanEducation,
                skills: cleanSkills,
                gender: cleanGender,
                email: cleanEmail,
                contactNumber: cleanContact,
                resumeFileName: safeResumeName,
                resumeSizeBytes: pdfBuffer.length,
                status: 'Submitted',
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
            applicationId = docRef.id;
        } else {
            console.warn('Firebase is not initialized. Continuing internship application confirmation flow.');
        }

        let emailSent = false;
        if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
            const transporter = createMailTransporter();
            const textBody = [
                `Hello ${cleanName},`,
                ``,
                `Thank you for applying to the JoelX Orbit Free Internship Program (with Real-World Project)!`,
                `Below is a complete copy of your submitted application details. Your uploaded Resume PDF is also attached to this email.`,
                ``,
                `Application Reference: ${applicationId}`,
                `Full Name: ${cleanName}`,
                `Internship Domain: ${cleanDomain}`,
                `Program Fee: Free (Real-World Project Included)`,
                `Education: ${cleanEducation}`,
                `Skills: ${cleanSkills}`,
                `Gender: ${cleanGender}`,
                `Mail ID: ${cleanEmail}`,
                `Contact Number: ${cleanContact}`,
                `Resume File Attached: ${safeResumeName}`,
                ``,
                `Our engineering team will review your profile and share your assigned project details shortly.`,
                ``,
                `Best regards,`,
                `JoelX Orbit Internship Team`
            ].join('\n');

            const htmlBody = `
                <div style="font-family: Arial, sans-serif; color: #222; max-width: 640px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
                    <div style="background-color: #0e0e0e; color: #ffffff; padding: 24px;">
                        <h2 style="margin: 0; color: #f9c591;">JoelX Orbit &mdash; Free Internship Confirmation</h2>
                        <p style="margin: 8px 0 0; font-size: 14px; color: #d1d5db;">Real-World Project Track Application Received</p>
                    </div>
                    <div style="padding: 24px;">
                        <p>Hello <strong>${escapeHtml(cleanName)}</strong>,</p>
                        <p>Thank you for applying to the <strong>JoelX Orbit Free Internship Program</strong>. Here is a complete copy of all information you submitted, along with your attached Resume PDF (<strong>${escapeHtml(safeResumeName)}</strong>):</p>
                        <table style="width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 14px;">
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold; width: 38%;">Reference ID</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;">${escapeHtml(applicationId)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Full Name</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;">${escapeHtml(cleanName)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Internship Domain</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;"><strong>${escapeHtml(cleanDomain)}</strong></td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Program Fee</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; color: #059669; font-weight: bold;">Free (Project Included)</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Education</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;">${escapeHtml(cleanEducation)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Skills</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;">${escapeHtml(cleanSkills)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Gender</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;">${escapeHtml(cleanGender)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Mail ID</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;">${escapeHtml(cleanEmail)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Contact Number</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;">${escapeHtml(cleanContact)}</td>
                            </tr>
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px; background: #f9fafb; font-weight: bold;">Attached Resume PDF</td>
                                <td style="border: 1px solid #e5e7eb; padding: 10px 12px;">${escapeHtml(safeResumeName)}</td>
                            </tr>
                        </table>
                        <p>Our engineering team will review your profile and assign your hands-on internship project shortly.</p>
                        <p style="margin-top: 20px;">Best regards,<br/><strong>JoelX Orbit Team</strong></p>
                    </div>
                </div>
            `;

            try {
                await transporter.sendMail({
                    from: `"JoelX Orbit Internships" <${process.env.SMTP_USER}>`,
                    to: cleanEmail,
                    bcc: process.env.SMTP_USER,
                    subject: `Internship Application Confirmation - ${cleanDomain} | JoelX Orbit`,
                    text: textBody,
                    html: htmlBody,
                    attachments: [
                        {
                            filename: safeResumeName,
                            content: pdfBuffer,
                            contentType: 'application/pdf'
                        }
                    ]
                });
                emailSent = true;
                console.log('Internship confirmation email sent to', cleanEmail);
            } catch (mailError) {
                console.error('Error sending internship confirmation email:', mailError);
            }
        } else {
            console.warn('SMTP environment variables are not configured; skipping internship email dispatch.');
        }

        res.status(200).json({
            success: true,
            id: applicationId,
            emailSent,
            application: {
                id: applicationId,
                fullName: cleanName,
                domain: cleanDomain,
                education: cleanEducation,
                skills: cleanSkills,
                gender: cleanGender,
                email: cleanEmail,
                contactNumber: cleanContact,
                resumeFileName: safeResumeName
            }
        });
    } catch (error) {
        console.error('Error submitting internship application:', error);
        res.status(500).json({ error: 'Failed to submit internship application.' });
    }
});

module.exports = router;
