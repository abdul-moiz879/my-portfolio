# Portfolio Website

A modern, responsive portfolio website for frontend developers with a complete backend system.

## 🚀 Features

- **Modern UI/UX Design** - Figma-inspired design with smooth animations
- **Fully Responsive** - Works perfectly on all devices
- **Contact Form** - Functional contact form with email notifications
- **Backend Server** - Node.js/Express backend for form handling
- **Email Integration** - Automatic email sending with nodemailer
- **Auto-Reply** - Sends confirmation emails to visitors
- **Rate Limiting** - Prevents spam and abuse
- **Security** - CORS enabled, input validation

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Gmail account (or other email provider)

## 🛠️ Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   ```bash
   # Copy the example environment file
   copy .env.example .env
   
   # Edit .env file with your email credentials
   notepad .env
   ```

3. **Gmail Setup (Recommended)**
   - Go to your Google Account: https://myaccount.google.com/
   - Enable 2-Factor Authentication
   - Generate an App Password: https://myaccount.google.com/apppasswords
   - Use the 16-character App Password in your `.env` file

4. **Configure .env File**
   ```env
   PORT=3000
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   RECIPIENT_EMAIL=your-email@gmail.com
   ```

## 🚀 Running the Server

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📧 Email Providers

### Gmail (Recommended)
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### Outlook/Hotmail
```env
EMAIL_SERVICE=hotmail
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password
```

### Custom SMTP
```javascript
// Edit server.js transporter configuration
const transporter = nodemailer.createTransport({
    host: 'smtp.example.com',
    port: 587,
    secure: false,
    auth: {
        user: 'your-email@example.com',
        pass: 'your-password'
    }
});
```

## 🌐 Deployment

### Deploy to Heroku
```bash
heroku create your-portfolio
heroku config:set EMAIL_USER=your-email@gmail.com
heroku config:set EMAIL_PASSWORD=your-app-password
heroku config:set RECIPIENT_EMAIL=your-email@gmail.com
git push heroku main
```

### Deploy to Vercel/Netlify
Convert to serverless functions or use the static site with EmailJS integration.

### Deploy to VPS/Cloud Server
```bash
# Install PM2 for process management
npm install -g pm2

# Start the server
pm2 start server.js --name portfolio

# Enable auto-start on server reboot
pm2 startup
pm2 save
```

## 📁 Project Structure

```
My Portfolio/
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # Frontend JavaScript
├── server.js           # Backend server
├── package.json        # Dependencies
├── .env               # Environment variables (create from .env.example)
├── .env.example       # Example environment variables
├── .gitignore         # Git ignore rules
└── README.md          # Documentation
```

## 🔧 API Endpoints

### Health Check
```
GET /api/health
Response: { status: 'ok', message: 'Portfolio backend is running', timestamp: '...' }
```

### Send Contact Form
```
POST /api/contact
Body: {
  name: string,
  email: string,
  subject: string,
  message: string
}
Response: { success: true, message: 'Message sent successfully!' }
```

## 🔐 Security Features

- **Rate Limiting** - Max 5 requests per 15 minutes per IP
- **Input Validation** - All fields are validated
- **Email Validation** - Valid email format required
- **CORS Protection** - Cross-origin requests handled
- **Sanitized Output** - No HTML injection in emails

## 🎨 Customization

### Update Personal Information
Edit `index.html`:
- Name, title, description
- Social media links
- Projects
- Skills
- Contact information

### Change Colors
Edit `styles.css` CSS variables:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #ec4899;
    /* ... more colors ... */
}
```

## 📝 Testing

1. Start the server
2. Open `http://localhost:3000` in your browser
3. Fill out the contact form
4. Check your email for the message and auto-reply

## 🐛 Troubleshooting

### Email Not Sending
- Verify `.env` configuration
- Check if 2FA is enabled (required for Gmail)
- Ensure App Password is correct (not regular password)
- Check spam folder
- Review server logs for errors

### Port Already in Use
```bash
# Change PORT in .env file
PORT=3001
```

### Module Not Found
```bash
# Reinstall dependencies
npm install
```

## 📄 License

MIT License - Feel free to use this for your own portfolio!

## 👤 Author

**Alex Morgan**
- Portfolio: http://localhost:3000
- GitHub: https://github.com
- LinkedIn: https://linkedin.com

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts
- Node.js & Express community

---

**Need help?** Open an issue or contact me through the portfolio website!
