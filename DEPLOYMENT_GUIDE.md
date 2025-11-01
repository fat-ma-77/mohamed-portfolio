# Deployment Guide: Deploy Your Portfolio to Vercel

This guide will walk you through deploying your portfolio website to Vercel (similar to https://fatima-portfolio-lake.vercel.app/).

## Prerequisites
- A GitHub account (free)
- A Vercel account (free)
- Git installed on your computer

---

## Step 1: Prepare Your Repository

### 1.1 Initialize Git (Already Done!)
✅ Git has been initialized in your project

### 1.2 Stage and Commit Your Files

Run these commands in your terminal (PowerShell):

```powershell
# Make sure you're in the project root directory
cd "C:\Users\hp\OneDrive\Documents\Mohamed portfolio"

# Stage all files
git add .

# Create your first commit
git commit -m "Initial commit: Portfolio website"
```

---

## Step 2: Create a GitHub Repository

### 2.1 Create Repository on GitHub

1. Go to [GitHub.com](https://github.com) and sign in (or create an account)
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `mohamed-portfolio` (or any name you prefer)
   - **Description**: "My portfolio website"
   - **Visibility**: Choose **Public** (required for free Vercel deployment)
   - **DO NOT** check "Initialize with README" (you already have files)
5. Click **"Create repository"**

### 2.2 Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these in PowerShell:

```powershell
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/mohamed-portfolio.git

# Rename your default branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

**Note**: You'll be prompted for your GitHub username and password (or Personal Access Token). If you use two-factor authentication, you'll need to create a Personal Access Token instead of using your password.

---

## Step 3: Deploy to Vercel

### 3.1 Sign Up/Login to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
3. Choose **"Continue with GitHub"** (this makes deployment easier)
4. Authorize Vercel to access your GitHub account

### 3.2 Import Your Project

1. After logging in, click **"Add New..."** → **"Project"**
2. You'll see a list of your GitHub repositories
3. Find and click **"Import"** next to your `mohamed-portfolio` repository

### 3.3 Configure Deployment Settings

In the deployment configuration:

1. **Framework Preset**: Select **"Other"** or **"Static Site"**
2. **Root Directory**: Set to `mohamed about me` (this is important!)
   - Click "Edit" next to Root Directory
   - Enter: `mohamed about me`
3. **Build Command**: Leave empty (it's a static site)
4. **Output Directory**: Leave empty or set to `.` (dot)
5. **Install Command**: Leave empty

### 3.4 Deploy!

1. Click **"Deploy"**
2. Wait 1-2 minutes for deployment to complete
3. Once done, you'll see a success message with your live URL!

Your portfolio will be live at: `https://mohamed-portfolio.vercel.app` (or similar)

---

## Step 4: Custom Domain (Optional)

If you want a custom domain like `mohamed-portfolio.com`:

1. In your Vercel project dashboard, go to **Settings** → **Domains**
2. Enter your domain name
3. Follow Vercel's instructions to configure DNS settings

---

## Updating Your Site

Whenever you make changes:

```powershell
# Stage your changes
git add .

# Commit your changes
git commit -m "Update portfolio"

# Push to GitHub
git push
```

Vercel will automatically detect the changes and redeploy your site (usually takes 1-2 minutes)!

---

## Troubleshooting

### Issue: Images not loading
- **Solution**: Make sure image paths in `index.html` are correct relative to the root directory

### Issue: 404 errors
- **Solution**: Double-check that Root Directory in Vercel is set to `mohamed about me`

### Issue: GitHub push fails
- **Solution**: Make sure you've authenticated. You may need to use a Personal Access Token instead of password

### Issue: Vercel can't find index.html
- **Solution**: Verify the Root Directory setting in Vercel project settings points to `mohamed about me`

---

## Need Help?

- Vercel Documentation: https://vercel.com/docs
- GitHub Help: https://docs.github.com
- Check your deployment logs in Vercel dashboard if something goes wrong

---

**That's it! Your portfolio will be live on the web! 🚀**

