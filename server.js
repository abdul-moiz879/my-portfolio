// ===============================================
// Portfolio Backend Server
// Handles contact form submissions and email sending
// ===============================================

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ===== Middleware =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(__dirname));

// Rate limiting to prevent spam
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});

// ===== Email Configuration =====
const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Verify email configuration
transporter.verify((error, success) => {
    if (error) {
        console.log('❌ Email configuration error:', error);
    } else {
        console.log('✅ Email server is ready to send messages');
    }
});

// ===== Routes =====

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'Portfolio backend is running',
        timestamp: new Date().toISOString()
    });
});

// Contact form endpoint
app.post('/api/contact', limiter, async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid email address' 
            });
        }

        // Email options - Send to yourself
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.RECIPIENT_EMAIL || process.env.EMAIL_USER,
            subject: `Portfolio Contact: ${subject}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
                    <div style="background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%); padding: 30px; border-radius: 10px 10px 0 0;">
                        <h2 style="color: white; margin: 0;">New Contact Form Submission</h2>
                    </div>
                    <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
                        <div style="margin-bottom: 20px;">
                            <h3 style="color: #6366f1; margin-bottom: 5px;">From:</h3>
                            <p style="margin: 0; font-size: 16px;"><strong>${name}</strong></p>
                        </div>
                        <div style="margin-bottom: 20px;">
                            <h3 style="color: #6366f1; margin-bottom: 5px;">Email:</h3>
                            <p style="margin: 0; font-size: 16px;"><a href="mailto:${email}" style="color: #ec4899;">${email}</a></p>
                        </div>
                        <div style="margin-bottom: 20px;">
                            <h3 style="color: #6366f1; margin-bottom: 5px;">Subject:</h3>
                            <p style="margin: 0; font-size: 16px;">${subject}</p>
                        </div>
                        <div style="margin-bottom: 20px;">
                            <h3 style="color: #6366f1; margin-bottom: 5px;">Message:</h3>
                            <p style="margin: 0; font-size: 16px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                        </div>
                        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;">
                        <p style="color: #666; font-size: 14px; margin: 0;">
                            This message was sent from your portfolio contact form on ${new Date().toLocaleString()}
                        </p>
                    </div>
                </div>
            `,
            replyTo: email
        };

        // Auto-reply email to sender
        const autoReplyOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Thank you for contacting me!',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
                    <div style="background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%); padding: 30px; border-radius: 10px 10px 0 0;">
                        <h2 style="color: white; margin: 0;">Thank You for Reaching Out!</h2>
                    </div>
                    <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
                        <p style="font-size: 16px; line-height: 1.6;">Hi ${name},</p>
                        <p style="font-size: 16px; line-height: 1.6;">
                            Thank you for contacting me through my portfolio website. I've received your message and will get back to you as soon as possible.
                        </p>
                        <div style="background: #f8f9fa; padding: 20px; border-left: 4px solid #6366f1; margin: 20px 0;">
                            <p style="margin: 0; font-size: 14px; color: #666;"><strong>Your message:</strong></p>
                            <p style="margin: 10px 0 0 0; font-size: 14px; white-space: pre-wrap;">${message}</p>
                        </div>
                        <p style="font-size: 16px; line-height: 1.6;">
                            Best regards,<br>
                            <strong>Alex Morgan</strong>
                        </p>
                        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;">
                        <p style="color: #666; font-size: 12px; margin: 0; text-align: center;">
                            This is an automated response. Please do not reply directly to this email.
                        </p>
                    </div>
                </div>
            `
        };

        // Send both emails
        try {
            await transporter.sendMail(mailOptions);
            await transporter.sendMail(autoReplyOptions);
            console.log(`✅ Message sent from ${name} (${email})`);
            
            res.json({ 
                success: true, 
                message: 'Message sent successfully! Check your email for confirmation.' 
            });
        } catch (emailError) {
            // Log email error but still return success for form submission
            console.error('❌ Email sending failed:', emailError.message);
            
            // Store the message even if email fails (you could save to a database here)
            console.log(`📝 Contact form submission received:
                Name: ${name}
                Email: ${email}
                Subject: ${subject}
                Message: ${message}
            `);
            
            res.json({ 
                success: true, 
                message: 'Thank you for your message! I\'ll get back to you soon.' 
            });
        }

    } catch (error) {
        console.error('❌ Error sending email:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to send message. Please try again later.' 
        });
    }
});

// Global error handler - ensures all errors return JSON
app.use((err, req, res, next) => {
    console.error('❌ Server error:', err);
    res.status(500).json({ 
        success: false, 
        message: 'Internal server error. Please try again later.' 
    });
});

// Handle 404
app.use((req, res) => {
    res.status(404).json({ 
        success: false, 
        message: 'Endpoint not found' 
    });
});

// ===== Start Server =====
app.listen(PORT, () => {
    console.log('=================================');
    console.log('🚀 Portfolio Backend Server');
    console.log('=================================');
    console.log(`📡 Server running on port ${PORT}`);
    console.log(`🌐 Local: http://localhost:${PORT}`);
    console.log(`📧 Email: ${process.env.EMAIL_USER || 'Not configured'}`);
    console.log('=================================');
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('👋 SIGTERM signal received: closing server');
    process.exit(0);
});
