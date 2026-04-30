import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import API from '../api/axios';
import JobForm from '../components/JobForm';

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await API.get('/jobs'); // Get all and filter for simplicity or add a get single route
        const foundJob = data.find(j => j._id === id);
        if (foundJob) {
          setJob(foundJob);
        } else {
          navigate('/jobs');
        }
      } catch (error) {
        console.error('Error fetching job:', error);
        navigate('/jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, navigate]);

  const handleUpdateJob = async (formData) => {
    try {
      await API.put(`/jobs/${id}`, formData);
      navigate('/jobs');
    } catch (error) {
      console.error('Error updating job:', error);
      alert(error.response?.data?.message || 'Failed to update job application');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-primary-600" size={48} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Edit Application</h1>
        <p className="text-slate-500">Update your application details for {job?.company}</p>
      </div>
      <JobForm 
        initialData={job} 
        onSubmit={handleUpdateJob} 
        title="Update Details" 
      />
    </div>
  );
};

export default EditJob;
