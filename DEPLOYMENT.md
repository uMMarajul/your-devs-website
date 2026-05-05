# Deployment Guide - Your Dev Solutions

This guide will help you deploy the Your Dev Solutions website to Vercel.

## Prerequisites

- GitHub account
- Vercel account (free tier is sufficient)
- Git installed on your computer

## Step 1: Push to GitHub

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Your Dev Solutions website"
```

2. Create a new repository on GitHub:
   - Go to https://github.com/new
   - Name it `your-dev-solutions`
   - Don't initialize with README (we already have one)
   - Click "Create repository"

3. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/your-dev-solutions.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option 1: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com and sign in
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Vercel will automatically detect Next.js
5. Click "Deploy"
6. Wait for deployment to complete (usually 1-2 minutes)
7. Your site will be live at `https://your-dev-solutions.vercel.app`

### Option 2: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **your-dev-solutions**
   - Directory? **./** (press Enter)
   - Override settings? **N**

5. For production deployment:
```bash
vercel --prod
```

## Step 3: Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions
5. Wait for DNS propagation (can take up to 48 hours)

## Environment Variables

Currently, this project doesn't require any environment variables. If you add features like:
- Email service (SendGrid, etc.)
- Analytics (Google Analytics, etc.)
- Database connections

Add them in Vercel:
1. Go to Project Settings → Environment Variables
2. Add your variables
3. Redeploy the project

## Automatic Deployments

Once connected to GitHub, Vercel will automatically:
- Deploy on every push to `main` branch
- Create preview deployments for pull requests
- Run build checks before deployment

## Build Commands

The following commands are used during deployment:

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Start production server
npm start
```

## Troubleshooting

### Build Fails
- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Test build locally: `npm run build`

### Site Not Loading
- Check Vercel deployment status
- Verify DNS settings if using custom domain
- Check browser console for errors

### Styling Issues
- Clear browser cache
- Ensure Tailwind CSS is properly configured
- Check `globals.css` is imported in layout

## Performance Optimization

Your site is already optimized with:
- ✅ Next.js Image optimization
- ✅ Automatic code splitting
- ✅ Server-side rendering
- ✅ Static generation where possible
- ✅ Minified CSS and JavaScript

## Monitoring

After deployment, monitor your site:
- Vercel Analytics (built-in)
- Google Search Console (for SEO)
- Uptime monitoring services

## Support

For deployment issues:
- Vercel Documentation: https://vercel.com/docs
- Next.js Documentation: https://nextjs.org/docs
- Contact: info@yourdevsolutions.com

---

**Congratulations!** Your website is now live and accessible to the world! 🎉
