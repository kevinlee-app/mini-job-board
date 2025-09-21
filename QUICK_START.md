# Quick Start Guide

Get your Mini Job Board up and running in 5 minutes!

## 🚀 Quick Deploy to Vercel

### Option 1: Deploy Button (Fastest)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/mini-job-board)

1. Click the deploy button above
2. Connect your GitHub account
3. Add your Supabase environment variables (see below)
4. Deploy!

### Option 2: Manual Deploy

1. **Fork this repository** on GitHub
2. **Create a Vercel account** at [vercel.com](https://vercel.com)
3. **Import your forked repository** in Vercel
4. **Add environment variables** (see below)
5. **Deploy!**

## 🔧 Environment Variables

In your Vercel project settings, add these environment variables:

| Variable | Value | Description |
|----------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project.supabase.co` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | Your Supabase anonymous key |

## Supabase Setup

1. **Create a Supabase project** at [supabase.com](https://supabase.com)
2. **Get your credentials** from Settings > API
3. **Run the SQL schema** (see below)
4. **Update authentication settings**

### Database Schema

Run this in your Supabase SQL Editor:

```sql
-- Create jobs table
CREATE TABLE public.jobs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  company_name TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  job_type TEXT NOT NULL CHECK (job_type IN ('Full-Time', 'Part-Time', 'Contract')),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view all jobs" ON public.jobs FOR SELECT USING (true);
CREATE POLICY "Users can insert their own jobs" ON public.jobs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own jobs" ON public.jobs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own jobs" ON public.jobs FOR DELETE USING (auth.uid() = user_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON public.jobs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### Authentication Settings

In Supabase Dashboard > Authentication > Settings:

- **Site URL**: `https://your-project.vercel.app`
- **Redirect URLs**: `https://your-project.vercel.app/auth/callback`

## Test Your Deployment

1. Visit your deployed URL
2. Sign up for a new account
3. Post a job
4. Browse jobs with filters
5. Edit/delete your jobs from dashboard

## You're Done!

Your Mini Job Board is now live and ready to use!

## Need More Help?

- [Full Setup Guide](./README.md)
- [Supabase Setup](./SUPABASE_SETUP.md)
- [Deployment Guide](./DEPLOYMENT.md)