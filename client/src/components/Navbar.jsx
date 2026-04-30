import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, PlusCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  if (!user) return null;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/dashboard" className="flex items-center space-x-2 group">
          <div className="bg-primary-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <Briefcase className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">JobTracker</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/dashboard" 
            className={`flex items-center space-x-1.5 font-medium transition-colors ${isActive('/dashboard') ? 'text-primary-600' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </Link>
          <Link 
            to="/jobs" 
            className={`flex items-center space-x-1.5 font-medium transition-colors ${isActive('/jobs') ? 'text-primary-600' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <Briefcase size={18} />
            <span>All Jobs</span>
          </Link>
          <Link 
            to="/jobs/new" 
            className="flex items-center space-x-1.5 bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-all shadow-sm shadow-primary-200"
          >
            <PlusCircle size={18} />
            <span>Add Job</span>
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-bold text-slate-900 leading-none">{user.name}</p>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>
          <button 
            onClick={logout}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
