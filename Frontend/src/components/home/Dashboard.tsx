import React from 'react';
import { Edit, Copy, Trash2, MoreHorizontal, FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useJob } from '../../contexts/JobContext';

const Dashboard: React.FC = () => {
  const { jobs, deleteJob } = useJob();

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this job posting?')) {
      deleteJob(id);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-success text-white';
      case 'draft':
        return 'bg-gray-200 text-gray-700';
      case 'reviewing':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-gray-200 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published':
        return <CheckCircle size={14} />;
      case 'draft':
        return <Clock size={14} />;
      case 'reviewing':
        return <AlertCircle size={14} />;
      default:
        return <Clock size={14} />;
    }
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-display mb-4 md:mb-0">
            Your Job Listings
          </h2>
          <div className="flex space-x-4">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-md text-gray-600 font-medium hover:bg-gray-50 transition-colors duration-300 flex items-center space-x-2">
              <FileText size={16} />
              <span>Filter</span>
            </button>
            <button className="px-4 py-2 bg-primary text-white rounded-md font-medium hover:bg-primary-dark transition-colors duration-300 flex items-center space-x-2">
              <span>+ New Job</span>
            </button>
          </div>
        </div>

        {jobs.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <FileText size={24} className="text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No job listings yet</h3>
            <p className="text-gray-600 mb-6">Create your first job post to get started</p>
            <button className="px-5 py-2 bg-primary text-white rounded-md font-medium hover:bg-primary-dark transition-colors duration-300">
              Create Job Post
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow-sm overflow-hidden transition-transform duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                        {getStatusIcon(job.status)}
                        <span className="ml-1 capitalize">{job.status}</span>
                      </span>
                    </div>
                    <div className="relative">
                      <button className="text-gray-400 hover:text-gray-600 focus:outline-none">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1">{job.title}</h3>
                  <p className="text-gray-500 text-sm mb-3">{job.location}</p>
                  <div className="text-sm text-gray-600 line-clamp-3 mb-4">{job.description}</div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Created {new Date(job.createdAt).toLocaleDateString()}</span>
                    <span>{job.applicants} applicants</span>
                  </div>
                </div>
                <div className="border-t border-gray-100 px-6 py-3 bg-gray-50 flex justify-between">
                  <button 
                    className="text-gray-600 hover:text-primary transition-colors duration-300"
                    title="Edit"
                  >
                    <Edit size={18} />
                  </button>
                  <button 
                    className="text-gray-600 hover:text-primary transition-colors duration-300"
                    title="Duplicate"
                  >
                    <Copy size={18} />
                  </button>
                  <button 
                    className="text-gray-600 hover:text-error transition-colors duration-300"
                    title="Delete"
                    onClick={() => handleDelete(job.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;