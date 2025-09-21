# Environment Setup Guide

## Current Status
✅ Next.js app is running at http://localhost:3000  
❌ Supabase not configured (using placeholder credentials)  
❌ Authentication not working  
❌ Database operations not working  

## Quick Setup (5 minutes)

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: mini-job-board
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose closest to your location
5. Click "Create new project"
6. Wait 2-3 minutes for setup to complete

### Step 2: Get Your Credentials
1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (starts with `https://`)
   - **anon public key** (starts with `eyJ`)

### Step 3: Create Local Environment File
Create a file called `.env.local` in your project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-url-here.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 4: Set Up Database
1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste this SQL:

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

4. Click "Run" to execute

### Step 5: Restart Development Server
After adding the environment variables:
```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## Test Your Setup

1. Go to http://localhost:3000
2. Click "Sign Up" in the navbar
3. Create a new account
4. Try posting a job
5. Check if it appears in your dashboard

## Troubleshooting

**Still seeing placeholder errors?**
- Make sure `.env.local` file is in the project root
- Restart the development server after adding environment variables
- Check that Supabase credentials are correct

**Authentication not working?**
- Verify Supabase project is fully set up (wait a few minutes)
- Check that the SQL schema was executed successfully
- Make sure environment variables are exactly correct

**Database errors?**
- Ensure you ran the SQL schema in Supabase
- Check that Row Level Security policies are created
- Verify the jobs table exists in your database

## Next: Deploy to Vercel

Once local setup is working, see `DEPLOYMENT.md` for deploying to Vercel!
