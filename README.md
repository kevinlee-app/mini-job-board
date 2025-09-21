# Mini Job Board

A full-stack job board application built with Next.js 15, Supabase, and Tailwind CSS. Companies can post jobs and users can browse them with filtering capabilities.

## ✨ Features

### Core Functionality
- **Authentication**: User sign up, sign in, and sign out using Supabase Auth
- **Job Posting**: Authenticated users can create job posts with:
  - Job title
  - Company name
  - Job description
  - Location
  - Job type (Full-Time, Part-Time, Contract)
- **Job Browsing**: Public page showing all job postings
- **Filtering**: Filter jobs by location and job type
- **Job Details**: Individual pages for each job posting
- **User Dashboard**: View, edit, and delete your posted jobs

### Technical Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Type Safety**: Full TypeScript implementation
- **Real-time Updates**: Supabase real-time subscriptions
- **Modern UI**: Clean, professional interface with Lucide React icons

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 18, TypeScript
- **Backend**: Supabase (Database + Authentication)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/mini-job-board.git
cd mini-job-board
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 4. Set up Database Schema

Run this SQL in your Supabase SQL editor:

```sql
-- Enable Row Level Security
ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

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

-- Enable Row Level Security on jobs table
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

-- Create policies for jobs table
CREATE POLICY "Users can view all jobs" ON public.jobs
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own jobs" ON public.jobs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own jobs" ON public.jobs
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own jobs" ON public.jobs
  FOR DELETE USING (auth.uid() = user_id);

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

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
mini-job-board/
├── src/
│   ├── app/                    # Next.js 15 App Router
│   │   ├── auth/              # Authentication pages
│   │   ├── jobs/              # Job-related pages
│   │   ├── dashboard/         # User dashboard
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utility functions
│   └── types/                 # TypeScript type definitions
├── public/                    # Static assets
└── README.md
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Key Components

- **Navbar**: Navigation with authentication state
- **JobCard**: Job listing card component
- **useUser**: Custom hook for authentication state
- **Supabase Client**: Configured for database and auth

## 🔐 Authentication Flow

1. Users can sign up with email/password
2. Supabase handles authentication state
3. Protected routes redirect to sign-in
4. User dashboard shows only user's jobs
5. CRUD operations are protected by RLS policies

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

### Environment Variables

Make sure to set these in your production environment:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 🔮 What Would I Improve If Given More Time?

### Short-term Improvements
- **Enhanced Filtering**: Add salary range, remote/hybrid options, company size filters
- **Search Functionality**: Full-text search across job titles and descriptions
- **Job Categories**: Add predefined job categories (Engineering, Design, Marketing, etc.)
- **Better Error Handling**: More detailed error messages and loading states
- **Form Validation**: Client-side validation with better UX feedback

### Medium-term Features
- **User Profiles**: Company profiles with logos and detailed information
- **Job Applications**: Application system with resume uploads
- **Email Notifications**: Notify users about new jobs matching their criteria
- **Job Favorites**: Save jobs for later viewing
- **Admin Dashboard**: Moderation tools for managing job postings
- **Analytics**: Track job views, applications, and user engagement

### Long-term Enhancements
- **Advanced Search**: Elasticsearch integration for powerful search capabilities
- **Recommendation System**: ML-based job recommendations for users
- **Company Reviews**: Employee reviews and company ratings
- **Salary Insights**: Salary data and market insights
- **API Documentation**: OpenAPI/Swagger documentation for the backend
- **Testing Suite**: Comprehensive unit and integration tests
- **Performance Optimization**: Caching, CDN, and database optimization

### Technical Improvements
- **Database Optimization**: Proper indexing, query optimization
- **Security Enhancements**: Rate limiting, input sanitization, CSRF protection
- **Monitoring**: Error tracking with Sentry, performance monitoring
- **SEO**: Meta tags, structured data, sitemap generation
- **Accessibility**: WCAG compliance, screen reader support
- **Internationalization**: Multi-language support



If you have any questions or suggestions, feel free to reach out:


- Email: kevinlee.appdev@gmail.com

---

Built using Next.js, Supabase, and Tailwind CSS