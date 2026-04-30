import React from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, ExternalLink, MapPin, DollarSign, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';

const JobCard = ({ job, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 leading-tight">{job.role}</h3>
          <p className="text-primary-600 font-medium">{job.company}</p>
        </div>
        <StatusBadge status={job.status} />
      </div>

      <div className="space-y-2 mb-4">
        {job.location && (
          <div className="flex items-center text-slate-500 text-sm">
            <MapPin size={16} className="mr-2" />
            {job.location}
          </div>
        )}
        {job.salary && (
          <div className="flex items-center text-slate-500 text-sm">
            <DollarSign size={16} className="mr-2" />
            {job.salary}
          </div>
        )}
        <div className="flex items-center text-slate-500 text-sm">
          <Calendar size={16} className="mr-2" />
          Applied: {formatDate(job.appliedDate)}
        </div>
      </div>

      {job.notes && (
        <p className="text-slate-600 text-sm line-clamp-2 mb-4 italic">
          "{job.notes}"
        </p>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex space-x-3">
          <Link 
            to={`/jobs/${job._id}/edit`} 
            className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            title="Edit Application"
          >
            <Edit2 size={18} />
          </Link>
          <button 
            onClick={() => onDelete(job._id)}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete Application"
          >
            <Trash2 size={18} />
          </button>
        </div>
        
        {job.jobUrl && (
          <a 
            href={job.jobUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center text-primary-600 text-sm font-medium hover:underline"
          >
            Job Link <ExternalLink size={14} className="ml-1" />
          </a>
        )}
      </div>
    </div>
  );
};

export default JobCard;
