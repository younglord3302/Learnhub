# Deployment Guide

This guide will help you deploy your Online Course Platform to Vercel or Netlify.

## Prerequisites

- A GitHub account
- Your project pushed to a GitHub repository
- A Vercel or Netlify account (free tier available)

## Option 1: Deploy to Vercel (Recommended)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - Online Course Platform"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Vite configuration
5. Click "Deploy"

**Configuration (Auto-detected):**

- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### Step 3: Custom Domain (Optional)

1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

---

## Option 2: Deploy to Netlify

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - Online Course Platform"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and sign in with GitHub
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub and select your repository
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

**Configuration is in `netlify.toml`:**

- Automatic SPA routing
- Security headers included
- Build optimization enabled

### Step 3: Custom Domain (Optional)

1. Go to "Domain settings"
2. Click "Add custom domain"
3. Follow DNS configuration instructions

---

## Build Verification

Before deploying, verify your build works locally:

```bash
npm run build
npm run preview
```

This will:

1. Build the production bundle
2. Start a local preview server
3. Open <http://localhost:4173>

---

## Troubleshooting

### Build Fails

**Issue:** Build command fails
**Solution:**

- Ensure all dependencies are in `package.json`
- Run `npm install` locally
- Check for errors with `npm run build`

### Routing Issues

**Issue:** 404 on page refresh
**Solution:**

- Vercel: `vercel.json` handles this automatically
- Netlify: `netlify.toml` includes redirect rules

---

## Performance Optimization

Both platforms provide:

- ✅ Automatic CDN distribution
- ✅ Edge caching
- ✅ Gzip/Brotli compression
- ✅ HTTP/2 support
- ✅ SSL certificates (free)

---

## Continuous Deployment

Both Vercel and Netlify automatically deploy when you push to your main branch:

```bash
git add .
git commit -m "Update feature"
git push origin main
```

Your site will automatically rebuild and deploy!

---

## Cost

Both platforms offer generous free tiers:

**Vercel Free Tier:**

- Unlimited personal projects
- 100GB bandwidth/month
- Automatic SSL

**Netlify Free Tier:**

- 100GB bandwidth/month
- 300 build minutes/month
- Automatic SSL

---

## Next Steps

1. ✅ Build verification completed
2. ✅ Configuration files created
3. 📤 Push to GitHub
4. 🚀 Deploy to Vercel or Netlify
5. 🌐 Add custom domain (optional)

Your Online Course Platform is ready for deployment! 🎉
