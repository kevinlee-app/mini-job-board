export interface Job {
  id: string
  title: string
  company_name: string
  description: string
  location: string
  job_type: 'Full-Time' | 'Part-Time' | 'Contract'
  created_at: string
  updated_at: string
  user_id: string
}

export interface User {
  id: string
  email: string
  created_at: string
}

export interface JobFormData {
  title: string
  company_name: string
  description: string
  location: string
  job_type: 'Full-Time' | 'Part-Time' | 'Contract'
}
