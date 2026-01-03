# 🚀 Deployment Guide - Abdul Moiz Portfolio

## Deploy to Vercel (Recommended - FREE)

### Step 1: Create GitHub Repository
1. Go to https://github.com and sign in
2. Click "New Repository"
3. Name it "my-portfolio"
4. Click "Create repository"

### Step 2: Push Code to GitHub
Open PowerShell in your portfolio folder and run:
```powershell
git init
git add .
git commit -m "Initial commit - Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
git push -u origin main
```

### Step 3: Deploy to Vercel
1. Go to https://vercel.com
2. Click "Sign Up" and use your GitHub account
3. Click "Import Project"
4. Select your "my-portfolio" repository
5. Click "Deploy"
6. Done! Your site will be live at: https://my-portfolio-username.vercel.app

### Step 4: Add Environment Variables (for email)
1. In Vercel dashboard, go to your project
2. Click "Settings" → "Environment Variables"
3. Add these variables:
   - EMAIL_USER: your-email@gmail.com
   - EMAIL_PASS: your-app-password
4. Redeploy the project

---

## Alternative: Deploy to Netlify

### Option 1: Netlify CLI
```powershell
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Option 2: Netlify Drop
1. Go to https://app.netlify.com/drop
2. Drag and drop your entire portfolio folder
3. Your site is live!

Note: For backend functionality, you'll need to convert to Netlify Functions.

---

## Alternative: Deploy to Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables in Settings
6. Your site will be live with a URL like: https://yourapp.railway.app

---

## Your Website URLs (after deployment):
- **Vercel**: https://my-portfolio-username.vercel.app
- **Netlify**: https://yoursite.netlify.app  
- **Railway**: https://yourapp.railway.app

## ✅ Your Portfolio is Ready!
- ✅ Professional design with modern UI/UX
- ✅ 6 functional project demos
- ✅ Contact form with backend API
- ✅ All resources hosted locally (no CDN)
- ✅ Mobile responsive
- ✅ Custom favicon
- ✅ Zero console errors

---

## 📝 Quick Deploy Commands

If you have Git installed:
```powershell
# Initialize Git
git init
git add .
git commit -m "Portfolio website ready"

# Connect to your GitHub repository
git remote add origin YOUR_GITHUB_URL
git push -u origin main
```

Then connect to Vercel/Netlify/Railway for automatic deployment!
