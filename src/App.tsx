import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  LayoutDashboard, 
  PlusCircle, 
  Users, 
  ChevronRight, 
  Search, 
  MapPin, 
  Clock, 
  BarChart3, 
  CheckCircle2, 
  AlertCircle, 
  XCircle,
  ArrowLeft,
  FileText,
  TrendingUp,
  Target,
  Layers,
  LogOut,
  User as UserIcon
} from 'lucide-react';
import { cn } from './lib/utils';

// Types
import { Job, Application, User } from './types';

// Pages
import CandidateJobBoard from './pages/CandidateJobBoard';
import JobDetails from './pages/JobDetails';
import ApplyForm from './pages/ApplyForm';
import ApplicationSuccess from './pages/ApplicationSuccess';
import RecruiterLogin from './pages/RecruiterLogin';
import RecruiterDashboard from './pages/RecruiterDashboard';
import CreateJob from './pages/CreateJob';
import ReviewQueue from './pages/ReviewQueue';
import CandidateAnalysis from './pages/CandidateAnalysis';
import ApplicantLogin from './pages/ApplicantLogin';
import ApplicantDashboard from './pages/ApplicantDashboard';

const Navbar = ({ user, onLogout }: { user: User | null, onLogout: () => void }) => {
  const location = useLocation();
  const isRecruiter = user?.role === 'recruiter';
  const isApplicant = user?.role === 'applicant';

  return (
    <nav className="sticky top-0 z-50 w-full bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
          </div>
          <span className="text-xl font-headline font-semibold tracking-tight">Candor</span>
        </Link>

        <div className="flex items-center gap-8">
          {!isRecruiter && (
            <Link to="/" className="text-sm font-medium text-on-surface hover:text-primary transition-colors">Find Jobs</Link>
          )}
          
          {!user ? (
            <>
              <Link to="/login" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">Applicant Login</Link>
              <Link to="/recruiter/login" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">Recruiter Portal</Link>
            </>
          ) : (
            <>
              {isRecruiter && (
                <>
                  <Link to="/recruiter/dashboard" className="text-sm font-medium text-on-surface hover:text-primary transition-colors flex items-center gap-2">
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <Link to="/recruiter/create-job" className="text-sm font-medium text-on-surface hover:text-primary transition-colors flex items-center gap-2">
                    <PlusCircle size={16} /> New Opening
                  </Link>
                </>
              )}
              {isApplicant && (
                <Link to="/dashboard" className="text-sm font-medium text-on-surface hover:text-primary transition-colors flex items-center gap-2">
                  <UserIcon size={16} /> My Applications
                </Link>
              )}
              <button 
                onClick={onLogout}
                className="text-sm font-medium text-error hover:text-error/80 transition-colors flex items-center gap-2"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const App = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('candor_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('candor_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('candor_user');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar user={user} onLogout={handleLogout} />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              {/* Candidate Routes */}
              <Route path="/" element={<CandidateJobBoard />} />
              <Route path="/job/:id" element={<JobDetails />} />
              <Route path="/job/:id/apply" element={<ApplyForm user={user} />} />
              <Route path="/success" element={<ApplicationSuccess />} />
              <Route path="/login" element={<ApplicantLogin onLogin={handleLogin} />} />
              <Route path="/dashboard" element={user?.role === 'applicant' ? <ApplicantDashboard user={user} /> : <Navigate to="/login" />} />

              {/* Recruiter Routes */}
              <Route path="/recruiter/login" element={<RecruiterLogin onLogin={handleLogin} />} />
              <Route path="/recruiter/dashboard" element={user?.role === 'recruiter' ? <RecruiterDashboard /> : <Navigate to="/recruiter/login" />} />
              <Route path="/recruiter/create-job" element={user?.role === 'recruiter' ? <CreateJob /> : <Navigate to="/recruiter/login" />} />
              <Route path="/recruiter/job/:id/review" element={user?.role === 'recruiter' ? <ReviewQueue /> : <Navigate to="/recruiter/login" />} />
              <Route path="/recruiter/application/:id" element={user?.role === 'recruiter' ? <CandidateAnalysis /> : <Navigate to="/recruiter/login" />} />
            </Routes>
          </AnimatePresence>
        </main>
        
        <footer className="py-12 bg-surface-container-low border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-on-surface-variant rounded flex items-center justify-center">
                <div className="w-3 h-3 bg-surface rounded-sm rotate-45" />
              </div>
              <span className="text-lg font-headline font-semibold opacity-60">Candor</span>
            </div>
            <p className="text-sm text-on-surface-variant">© 2026 Candor AI. High-integrity hiring for high-impact teams.</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-on-surface-variant hover:text-primary">Privacy</a>
              <a href="#" className="text-sm text-on-surface-variant hover:text-primary">Terms</a>
              <a href="#" className="text-sm text-on-surface-variant hover:text-primary">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
