import React from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import JobForm from '../components/JobForm';

const AddJob = () => {
  const navigate = useNavigate();

  const handleAddJob = async (formData) => {
    try {
      await API.post('/jobs', formData);
      navigate('/jobs');
    } catch (error) {
      console.error('Error adding job:', error);
      alert(error.response?.data?.message || 'Failed to add job application');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Add New Application</h1>
        <p className="text-slate-500">Enter the details of your job application</p>
      </div>
      <JobForm onSubmit={handleAddJob} title="Application Details" />
    </div>
  );
};

export default AddJob;
