# Vercel Deployment Guide for StudySearch

## Prerequisites

- GitHub account
- Vercel account (sign up at vercel.com)
- MongoDB Atlas database
- Resend API key

## Step-by-Step Deployment

### 1. Prepare Your Repository

First, initialize git and push to GitHub if you haven't already:

```bash
cd "d:\Download\unified-search-landing-page (1)"
git init
git add .
git commit -m "Initial commit - StudySearch landing page"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Import Project to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

### 3. Configure Environment Variables

In Vercel project settings, add these environment variables:

**Required Variables:**

```
RESEND_API_KEY=re_KB7xCGWV_PYwUvwWuL6zUhGXkYrgotnVi
MONGODB_URI=mongodb+srv://nithin:nithin@cluster0.wob2cfi.mongodb.net/Studeysearch?retryWrites=true&w=majority&appName=Cluster0
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

**Important:**

- Replace `NEXT_PUBLIC_APP_URL` with your actual Vercel domain after first deployment
- Keep `RESEND_API_KEY` and `MONGODB_URI` secure

### 4. Deploy

1. Click "Deploy"
2. Wait for build to complete (2-3 minutes)
3. Your site will be live at `https://your-project.vercel.app`

### 5. Update Environment Variable

After first deployment:

1. Copy your Vercel URL
2. Go to Project Settings → Environment Variables
3. Update `NEXT_PUBLIC_APP_URL` with your actual domain
4. Redeploy from Deployments tab

### 6. Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_APP_URL` to your custom domain

## Testing After Deployment

1. Visit your deployed site
2. Test the waitlist form
3. Check email delivery
4. Test referral system with `?ref=CODE`
5. Verify MongoDB data storage

## Troubleshooting

### MongoDB Connection Issues

- Whitelist Vercel IPs in MongoDB Atlas (or use 0.0.0.0/0 for all IPs)
- Database Access → Network Access → Add IP Address → Allow Access from Anywhere

### Email Not Sending

- Verify Resend API key is correct
- Check Resend dashboard for logs
- Verify sender domain/email

### Build Fails

- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Verify TypeScript types are correct

## MongoDB Atlas Network Access

**Critical:** Allow Vercel to access MongoDB:

1. Go to MongoDB Atlas
2. Network Access
3. Add IP Address
4. Click "Allow Access from Anywhere" (0.0.0.0/0)
5. Or add specific Vercel IP ranges

## Performance Optimization

Your app is already optimized with:

- ✅ Static generation where possible
- ✅ Image optimization with Next.js Image
- ✅ Code splitting
- ✅ Font optimization
- ✅ Analytics via Vercel

## Monitoring

- **Vercel Analytics**: Built-in, automatically enabled
- **MongoDB Atlas**: Monitor database usage
- **Resend Dashboard**: Track email delivery

## Continuous Deployment

Any push to `main` branch will trigger automatic deployment:

```bash
git add .
git commit -m "Update feature"
git push origin main
```

## Support

If you encounter issues:

1. Check Vercel build logs
2. Review function logs in Vercel dashboard
3. Check MongoDB connection in Atlas
4. Verify environment variables are set correctly

---

**Your app is now production-ready! 🚀**
