import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  BarChart3,
  MessageSquare,
  TrendingUp,
  Mail,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Application, Job, User } from '../types';
import { cn } from '../lib/utils';

const ApplicantDashboard = ({ user }: { user: User }) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [jobs, setJobs] = useState<Record<string, Job>>({});
  const [emails, setEmails] = useState<any[]>([]);
  const [expandedEmails, setExpandedEmails] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchData = async () => {
      const [appsRes, jobsRes, emailsRes] = await Promise.all([
        fetch('/api/applications'),
        fetch('/api/jobs'),
        fetch(`/api/emails?applicantEmail=${user.email}`)
      ]);
      const appsData = await appsRes.json();
      const jobsData = await jobsRes.json();
      const emailsData = await emailsRes.json();
      
      // Filter for current user
      const userApps = appsData.filter((a: Application) => a.applicantId === user.id);
      setApplications(userApps);
      setEmails(emailsData);
      
      const jobsMap = jobsData.reduce((acc: Record<string, Job>, job: Job) => {
        acc[job.id] = job;
        return acc;
      }, {});
      setJobs(jobsMap);
    };
    fetchData();
  }, [user.id, user.email]);

  const toggleEmails = (appId: string) => {
    setExpandedEmails(prev => ({ ...prev, [appId]: !prev[appId] }));
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-headline font-bold tracking-tight mb-2">My Applications</h1>
        <p className="text-on-surface-variant">Track your progress and view personalized feedback for each role.</p>
      </div>

      <div className="grid gap-6">
        {applications.length === 0 ? (
          <div className="p-24 text-center bg-surface-container-lowest border border-dashed border-outline-variant rounded-3xl">
            <Briefcase className="mx-auto text-on-surface-variant mb-4 opacity-20" size={48} />
            <p className="text-on-surface-variant mb-6">You haven't applied to any jobs yet.</p>
            <Link to="/" className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dim transition-all">
              Browse Openings
            </Link>
          </div>
        ) : (
          applications.map((app, index) => {
            const job = jobs[app.jobId];
            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface-container-lowest border border-outline-variant rounded-3xl overflow-hidden shadow-sm"
              >
                <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6 border-b border-outline-variant">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-surface-container-high rounded-2xl flex items-center justify-center text-primary shrink-0">
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-headline font-bold">{job?.title || 'Loading...'}</h3>
                      <p className="text-sm text-on-surface-variant">{job?.department} • Applied {new Date(app.appliedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5",
                        app.status === 'shortlisted' ? "bg-green-100 text-green-700" :
                        app.status === 'review' ? "bg-orange-100 text-orange-700" :
                        "bg-red-100 text-red-700"
                      )}>
                        {app.status === 'shortlisted' ? <CheckCircle2 size={12} /> : 
                         app.status === 'review' ? <Clock size={12} /> : 
                         <XCircle size={12} />}
                        {app.status}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 bg-surface-container-low/30">
                  <div className="flex items-center gap-2 mb-4">
                    <MessageSquare size={18} className="text-primary" />
                    <h4 className="font-bold text-on-surface">Application Feedback & Insights</h4>
                  </div>
                  <p className="text-on-surface-variant leading-relaxed mb-6">
                    {app.aiAnalysis.summary}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
                        <TrendingUp size={16} className="text-primary" /> Growth Areas
                      </div>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{app.aiAnalysis.growth}</p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
                        <CheckCircle2 size={16} className="text-primary" /> Key Strengths
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {app.aiAnalysis.strengths.slice(0, 3).map(s => (
                          <span key={s} className="px-2 py-1 bg-surface-container-high rounded text-[10px] font-bold uppercase tracking-tighter">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {app.aiAnalysis.feedback && (
                    <div className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/10">
                      <div className="flex items-center gap-2 mb-3">
                        <MessageSquare size={16} className="text-primary" />
                        <h5 className="text-xs font-bold uppercase tracking-widest text-primary">Personalized Feedback</h5>
                      </div>
                      <p className="text-sm text-on-surface-variant leading-relaxed italic">
                        "{app.aiAnalysis.feedback}"
                      </p>
                    </div>
                  )}

                  {/* Communication Logs section */}
                  {(() => {
                    const appEmails = emails.filter(e => e.applicationId === app.id);
                    if (appEmails.length === 0) return null;
                    return (
                      <div className="mt-6 border-t border-outline-variant pt-6">
                        <button
                          type="button"
                          onClick={() => toggleEmails(app.id)}
                          className="flex items-center justify-between w-full text-left font-bold text-sm text-primary hover:underline"
                        >
                          <span className="flex items-center gap-2">
                            <Mail size={16} />
                            Automated Candidate Communication Logs ({appEmails.length})
                          </span>
                          {expandedEmails[app.id] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        
                        {expandedEmails[app.id] && (
                          <div className="mt-4 space-y-4">
                            {appEmails.map((email: any) => (
                              <div key={email.id} className="p-5 bg-surface-container-low border border-outline-variant rounded-2xl shadow-inner">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-2 border-b border-outline-variant/50">
                                  <div>
                                    <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">From: Automated Candor Engine</span>
                                    <h5 className="font-bold text-sm text-on-surface mt-0.5">{email.subject}</h5>
                                  </div>
                                  <span className="text-[10px] text-on-surface-variant font-mono bg-surface-container-high px-2 py-1 rounded shrink-0">
                                    {new Date(email.sentAt).toLocaleString()}
                                  </span>
                                </div>
                                <p className="text-xs text-on-surface-variant leading-relaxed whitespace-pre-wrap">
                                  {email.body}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ApplicantDashboard;
