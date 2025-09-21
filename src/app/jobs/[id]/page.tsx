import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { MapPin, Briefcase, Clock, Building } from 'lucide-react'

interface JobDetailPageProps {
  params: Promise<{
    id: string
  }>
}

async function getJob(id: string) {
  const { data: job, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !job) {
    return null
  }

  return job
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params
  const job = await getJob(id)

  if (!job) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow rounded-lg p-8">
          <div className="mb-8">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-4xl font-bold text-gray-900">{job.title}</h1>
              <span className="bg-primary-100 text-primary-800 text-sm font-medium px-3 py-1 rounded-full">
                {job.job_type}
              </span>
            </div>

            <div className="flex items-center text-xl text-gray-700 mb-2">
              <Building className="w-5 h-5 mr-2" />
              <span>{job.company_name}</span>
            </div>

            <div className="flex items-center text-gray-600 mb-4">
              <MapPin className="w-4 h-4 mr-2" />
              <span>{job.location}</span>
            </div>

            <div className="flex items-center text-gray-500 text-sm">
              <Clock className="w-4 h-4 mr-1" />
              <span>Posted on {new Date(job.created_at).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="prose max-w-none">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Job Description</h2>
            <div className="text-gray-700 whitespace-pre-wrap">
              {job.description}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                Job ID: {job.id}
              </div>
              <a
                href="mailto:contact@example.com?subject=Application for Job"
                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
