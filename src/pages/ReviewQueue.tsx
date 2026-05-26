import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Users, Target, Clock, XCircle, ChevronRight, BarChart3 } from 'lucide-react';
import { Job, Application } from '../types';
import { cn } from '../lib/utils';

const ReviewQueue = () => {
  const { id } = useParams();
  const [job, setJob] = useState<Job | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [filter, setFilter] = useState<'all' | 'shortlisted' | 'review' | 'rejected'>('review');

  useEffect(() => {
    Promise.all([
      fetch(`/api/jobs/${id}`).then(res => res.json()),
      fetch('/api/applications').then(res => res.json())
    ]).then(([jobData, appsData]) => {
      setJob(jobData);
      setApplications(appsData.filter((a: Application) => a.jobId === id));
    });
  }, [id]);

  const filteredApps = applications.filter(app => filter === 'all' || app.status === filter);

  if (!job) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link 
        to="/recruiter/dashboard"
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-8"
      >
        <ArrowLeft size={18} /> Back to dashboard
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2 py-0.5 bg-surface-container-high rounded text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              {job.department}
            </span>
            <h1 className="text-3xl font-headline font-bold tracking-tight">{job.title}</h1>
          </div>
          <p className="text-on-surface-variant">Reviewing {applications.length} total applicants</p>
        </div>

        <div className="flex bg-surface-container-low p-1 rounded-xl border border-outline-variant">
          {(['shortlisted', 'review', 'rejected', 'all'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all",
                filter === f ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {filteredApps.length === 0 ? (
          <div className="p-24 text-center bg-surface-container-lowest border border-dashed border-outline-variant rounded-3xl">
            <Users className="mx-auto text-on-surface-variant mb-4 opacity-20" size={48} />
            <p className="text-on-surface-variant">No candidates in this queue.</p>
          </div>
        ) : (
          filteredApps.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link 
                to={`/recruiter/application/${app.id}`}
                className="p-6 bg-surface-container-lowest border border-outline-variant rounded-2xl hover:border-primary/50 hover:shadow-md transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-on-surface-variant font-bold">
                    {app.candidateName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{app.candidateName}</h3>
                    <p className="text-sm text-on-surface-variant">{app.candidateEmail} • Applied {new Date(app.appliedAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-12">
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2 mb-1">
                      <BarChart3 size={14} className="text-primary" />
                      <span className="text-lg font-headline font-bold">{app.score}</span>
                      <span className="text-[10px] text-on-surface-variant font-bold uppercase">AI Score</span>
                    </div>
                    <div className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest",
                      app.status === 'shortlisted' ? "bg-green-100 text-green-700" :
                      app.status === 'review' ? "bg-orange-100 text-orange-700" :
                      "bg-red-100 text-red-700"
                    )}>
                      {app.status}
                    </div>
                  </div>
                  <ChevronRight className="text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewQueue;
