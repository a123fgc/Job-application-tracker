import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, CheckCircle, Clock, XCircle, Plus, ArrowRight, Loader2 } from 'lucide-react';
import API from '../api/axios';
import StatsCard from '../components/StatsCard';
import JobCard from '../components/JobCard';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, jobsRes] = await Promise.all([
          API.get('/jobs/stats'),
          API.get('/jobs')
        ]);
        setStats(statsRes.data);
        setRecentJobs(jobsRes.data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleDeleteJob = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await API.delete(`/jobs/${id}`);
        setRecentJobs(recentJobs.filter(job => job._id !== id));
        // Refresh stats
        const statsRes = await API.get('/jobs/stats');
        setStats(statsRes.data);
      } catch (error) {
        console.error('Error deleting job:', error);
      }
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
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Your Dashboard</h1>
          <p className="text-slate-500">Track your progress and upcoming interviews</p>
        </div>
        <Link 
          to="/jobs/new" 
          className="flex items-center justify-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
        >
          <Plus size={20} />
          <span>New Application</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatsCard 
          title="Total Applications" 
          value={stats?.Total || 0} 
          icon={Briefcase} 
          colorClass="bg-blue-50 text-blue-600"
        />
        <StatsCard 
          title="Applied" 
          value={stats?.Applied || 0} 
          icon={Clock} 
          colorClass="bg-indigo-50 text-indigo-600"
        />
        <StatsCard 
          title="Interviews" 
          value={stats?.Interview || 0} 
          icon={CheckCircle} 
          colorClass="bg-yellow-50 text-yellow-600"
        />
        <StatsCard 
          title="Offers" 
          value={stats?.Offer || 0} 
          icon={CheckCircle} 
          colorClass="bg-green-50 text-green-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">Recent Applications</h2>
            <Link to="/jobs" className="text-primary-600 font-semibold flex items-center hover:underline text-sm">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          {recentJobs.length > 0 ? (
            <div className="space-y-4">
              {recentJobs.map(job => (
                <JobCard key={job._id} job={job} onDelete={handleDeleteJob} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="text-slate-300" size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">No applications yet</h3>
              <p className="text-slate-500 mb-6">Start your journey by adding your first job application.</p>
              <Link 
                to="/jobs/new" 
                className="inline-flex items-center text-primary-600 font-bold hover:underline"
              >
                Add your first job <Plus size={16} className="ml-1" />
              </Link>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 mb-6">Application Status</h2>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            {['Applied', 'Interview', 'Offer', 'Rejected'].map(status => {
              const count = stats ? stats[status] || 0 : 0;
              const percentage = stats?.Total > 0 ? (count / stats.Total) * 100 : 0;
              
              let barColor = "bg-blue-500";
              if (status === 'Interview') barColor = "bg-yellow-500";
              if (status === 'Offer') barColor = "bg-green-500";
              if (status === 'Rejected') barColor = "bg-red-500";

              return (
                <div key={status} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-slate-700">{status}</span>
                    <span className="text-slate-500">{count} ({Math.round(percentage)}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className={`${barColor} h-2 rounded-full transition-all duration-500`} 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
