import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  Users, 
  Briefcase, 
  Clock, 
  ChevronRight, 
  PlusCircle,
  TrendingUp,
  Target,
  Layers,
  AlertCircle,
  Mail
} from 'lucide-react';
import { Job, Application } from '../types';
import { cn } from '../lib/utils';

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [emails, setEmails] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/api/jobs').then(res => res.json()),
      fetch('/api/applications').then(res => res.json()),
      fetch('/api/emails').then(res => res.json())
    ]).then(([jobsData, appsData, emailsData]) => {
      setJobs(jobsData);
      setApplications(appsData);
      setEmails(emailsData);
    });
  }, []);

  const stats = [
    { label: 'Active Openings', value: jobs.length, icon: Briefcase, color: 'text-primary' },
    { label: 'Total Applicants', value: applications.length, icon: Users, color: 'text-blue-500' },
    { label: 'Review Queue', value: applications.filter(a => a.status === 'review').length, icon: Clock, color: 'text-orange-500' },
    { label: 'Shortlisted', value: applications.filter(a => a.status === 'shortlisted').length, icon: Target, color: 'text-green-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight mb-2">Recruiter Dashboard</h1>
          <p className="text-on-surface-variant">Welcome back. Here's an overview of your hiring pipeline.</p>
        </div>
        <Link 
          to="/recruiter/create-job"
          className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
        >
          <PlusCircle size={20} /> Create New Opening
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-sm"
          >
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-surface-container-high", stat.color)}>
              <stat.icon size={20} />
            </div>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-3xl font-headline font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-headline font-bold">Active Openings</h2>
              <button className="text-sm text-primary font-bold hover:underline">View All</button>
            </div>
            <div className="grid gap-4">
              {jobs.map(job => (
                <Link 
                  key={job.id}
                  to={`/recruiter/job/${job.id}/review`}
                  className="p-5 bg-surface-container-lowest border border-outline-variant rounded-2xl hover:border-primary/50 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-surface-container-high rounded-lg flex items-center justify-center text-primary">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold group-hover:text-primary transition-colors">{job.title}</h3>
                      <p className="text-xs text-on-surface-variant">{job.department} • {job.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <p className="text-sm font-bold">{applications.filter(a => a.jobId === job.id).length}</p>
                      <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-tighter">Applicants</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-orange-500">{applications.filter(a => a.jobId === job.id && a.status === 'review').length}</p>
                      <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-tighter">In Review</p>
                    </div>
                    <ChevronRight className="text-on-surface-variant group-hover:text-primary transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-headline font-bold mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {applications.slice(0, 5).map(app => (
                <div key={app.id} className="p-4 bg-surface-container-low/50 rounded-xl border border-outline-variant/50 flex gap-3">
                  <div className="w-8 h-8 bg-surface-container-highest rounded-full flex items-center justify-center text-on-surface-variant">
                    <Users size={14} />
                  </div>
                  <div>
                    <p className="text-sm">
                      <span className="font-bold">{app.candidateName}</span> applied for <span className="font-medium">{jobs.find(j => j.id === app.jobId)?.title}</span>
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1">{new Date(app.appliedAt).toLocaleTimeString()} • AI Score: {app.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-low/30 rounded-2xl border border-outline-variant p-6">
            <h2 className="text-md font-headline font-bold mb-4 flex items-center gap-2 text-on-surface">
              <Mail size={18} className="text-primary" /> Automated Communications Outbox
            </h2>
            <div className="space-y-4 max-h-[220px] overflow-y-auto">
              {emails.length === 0 ? (
                <p className="text-xs text-on-surface-variant italic">No outgoing automated emails logged.</p>
              ) : (
                emails.slice().reverse().map(email => (
                  <div key={email.id} className="p-3 bg-surface-container-lowest border border-outline-variant/60 rounded-xl">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold text-on-surface truncate pr-2">{email.recipientName}</span>
                      <span className={cn(
                        "text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded",
                        email.type === 'shortlist' ? "bg-green-100 text-green-700" :
                        email.type === 'review' ? "bg-orange-100 text-orange-700" :
                        "bg-red-100 text-red-700"
                      )}>
                        {email.type}
                      </span>
                    </div>
                    <p className="text-[10px] text-primary truncate font-bold">{email.subject}</p>
                    <p className="text-[10px] text-on-surface-variant font-mono mt-1 text-right">
                      {new Date(email.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="p-6 bg-primary text-white rounded-3xl shadow-lg shadow-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={20} />
              <h3 className="font-bold">AI Insights</h3>
            </div>
            <p className="text-sm opacity-90 leading-relaxed mb-4">
              Your average candidate score has increased by 12% this month. The "Senior Software Architect" role is attracting high-impact talent.
            </p>
            <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold transition-all">
              View Full Report
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
