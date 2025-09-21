import Link from 'next/link'
import { Job } from '@/types'
import { MapPin, Briefcase, Clock } from 'lucide-react'

interface JobCardProps {
  job: Job
}

export function JobCard({ job }: JobCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
        <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
          {job.job_type}
        </span>
      </div>

      <p className="text-lg font-medium text-gray-700 mb-2">{job.company_name}</p>
      
      <div className="flex items-center text-gray-600 mb-3">
        <MapPin className="w-4 h-4 mr-1" />
        <span className="text-sm">{job.location}</span>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {job.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center text-gray-500 text-xs">
          <Clock className="w-3 h-3 mr-1" />
          <span>{new Date(job.created_at).toLocaleDateString()}</span>
        </div>
        
        <Link
          href={`/jobs/${job.id}`}
          className="text-primary-600 hover:text-primary-700 font-medium text-sm"
        >
          View Details →
        </Link>
      </div>
    </div>
  )
}
