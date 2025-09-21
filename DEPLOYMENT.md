# Deployment Guide

This guide will help you deploy the Mini Job Board application to Vercel.

## Prerequisites

- GitHub account
- Vercel account (sign up at [vercel.com](https://vercel.com))
- Supabase project set up (see [SUPABASE_SETUP.md](./SUPABASE_SETUP.md))

## 1. Push to GitHub

1. Initialize git in your project directory:
   ```bash
   cd mini-job-board
   git init
   ```

2. Add all files:
   ```bash
   git add .
   ```

3. Commit your changes:
   ```bash
   git commit -m "Initial commit: Mini Job Board app"
   ```

4. Create a new repository on GitHub and push your code:
   ```bash
   git remote add origin https://github.com/yourusername/mini-job-board.git
   git branch -M main
   git push -u origin main
   ```

## 2. Deploy to Vercel

### Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from your project directory:
   ```bash
   vercel
   ```

4. Follow the prompts:
   - Link to existing project? **N** (No)
   - Project name: **mini-job-board** (or your preferred name)
   - Directory: **.** (current directory)
   - Override settings? **N** (No)

## 4. Update Supabase Settings

1. Go to your Supabase dashboard
2. Navigate to **Authentication** > **Settings**
3. Update the following:
   - **Site URL**: `https://your-project.vercel.app`
   - **Redirect URLs**: Add `https://your-project.vercel.app/auth/callback`

## 5. Redeploy

After adding environment variables:

1. Go to **Deployments** tab in Vercel
2. Click the three dots on the latest deployment
3. Click "Redeploy"

Or trigger a new deployment by pushing to your main branch:
```bash
git commit --allow-empty -m "Trigger deployment"
git push
```

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |

### Getting Help

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Supabase Deployment Guide](https://supabase.com/docs/guides/hosting)