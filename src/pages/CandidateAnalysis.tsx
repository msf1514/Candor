import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  TrendingUp, 
  Target, 
  Layers, 
  BarChart3,
  MessageSquare,
  ChevronRight,
  User
} from 'lucide-react';
import { Application, Job } from '../types';

const CandidateAnalysis = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState<Application | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [remark, setRemark] = useState('');

  useEffect(() => {
    fetch('/api/applications')
      .then(res => res.json())
      .then(apps => {
        const app = apps.find((a: Application) => a.id === id);
        setApplication(app);
        if (app) {
          fetch(`/api/jobs/${app.jobId}`)
            .then(res => res.json())
            .then(setJob);
        }
      });
  }, [id]);

  const updateStatus = async (status: 'shortlisted' | 'rejected') => {
    const res = await fetch(`/api/applications/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, internalRemark: remark })
    });
    if (res.ok) navigate(-1);
  };

  if (!application || !job) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-8"
      >
        <ArrowLeft size={18} /> Back to queue
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 md:p-12 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-surface-container-high rounded-3xl flex items-center justify-center text-primary text-3xl font-bold">
                  {application.candidateName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h1 className="text-3xl font-headline font-bold tracking-tight mb-1">{application.candidateName}</h1>
                  <p className="text-on-surface-variant flex items-center gap-2">
                    {application.candidateEmail} • {application.candidatePhone}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-surface-container-high rounded text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                      Applying for: {job.title}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="text-5xl font-headline font-bold text-primary mb-1">{application.score}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">AI Match Score</div>
              </div>
            </div>

            {application.customFieldAnswers && Object.keys(application.customFieldAnswers).length > 0 && (
              <div className="mb-12 p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
                <h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-4 flex items-center gap-2">
                  <Layers size={16} className="text-primary" /> Additional Application Details
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {Object.entries(application.customFieldAnswers).map(([label, answer]) => (
                    <div key={label} className="space-y-1">
                      <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{label}</p>
                      <p className="text-sm font-medium text-on-surface">{answer as string}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-12">
              <div>
                <h2 className="text-xl font-headline font-bold mb-4 flex items-center gap-2">
                  <MessageSquare className="text-primary" size={20} /> AI Executive Summary
                </h2>
                <p className="text-lg text-on-surface-variant leading-relaxed italic">
                  "{application.aiAnalysis.summary}"
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 bg-green-50 rounded-2xl border border-green-100">
                  <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
                    <CheckCircle2 size={18} /> Key Strengths
                  </h3>
                  <ul className="space-y-3">
                    {application.aiAnalysis.strengths.map((s, i) => (
                      <li key={i} className="text-sm text-green-700 flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 bg-green-400 rounded-full shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
                  <h3 className="font-bold text-red-800 mb-4 flex items-center gap-2">
                    <AlertCircle size={18} /> Potential Risks
                  </h3>
                  <ul className="space-y-3">
                    {application.aiAnalysis.weaknesses.map((w, i) => (
                      <li key={i} className="text-sm text-red-700 flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 bg-red-400 rounded-full shrink-0" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant">
                <h3 className="font-bold text-on-surface mb-4 flex items-center gap-2">
                  <MessageSquare size={18} className="text-primary" /> Personalized Candidate Feedback
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {application.aiAnalysis.feedback || "Feedback will be generated upon rejection."}
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-surface-container-high rounded-xl flex items-center justify-center text-primary shrink-0">
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">Impact Analysis</h3>
                    <p className="text-on-surface-variant leading-relaxed">{application.aiAnalysis.impact}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-surface-container-high rounded-xl flex items-center justify-center text-primary shrink-0">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">Growth Trajectory</h3>
                    <p className="text-on-surface-variant leading-relaxed">{application.aiAnalysis.growth}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-surface-container-high rounded-xl flex items-center justify-center text-primary shrink-0">
                    <Layers size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">Technical Depth</h3>
                    <p className="text-on-surface-variant leading-relaxed">{application.aiAnalysis.depth}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-headline font-bold mb-6">Decision Panel</h2>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Internal Remarks</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="Add notes for the hiring team..."
                  value={remark}
                  onChange={e => setRemark(e.target.value)}
                />
              </div>

              <div className="grid gap-3">
                <button 
                  onClick={() => updateStatus('shortlisted')}
                  className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={20} /> Shortlist Candidate
                </button>
                <button 
                  onClick={() => updateStatus('rejected')}
                  className="w-full py-4 bg-surface-container-high text-error font-bold rounded-2xl hover:bg-error/10 transition-all flex items-center justify-center gap-2"
                >
                  <XCircle size={20} /> Reject Candidate
                </button>
              </div>
              
              <p className="text-[10px] text-on-surface-variant text-center leading-relaxed">
                Rejecting will trigger a personalized AI response based on the analysis above.
              </p>
            </div>
          </section>

          <section className="p-8 bg-surface-container-low rounded-3xl border border-outline-variant">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <User size={18} /> Candidate Info
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Applied</span>
                <span className="font-medium">{new Date(application.appliedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Source</span>
                <span className="font-medium">Direct Application</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Notice Period</span>
                <span className="font-medium">Immediate</span>
              </div>
            </div>
            <button className="w-full mt-6 py-2 border border-outline-variant rounded-xl text-xs font-bold hover:bg-surface-container-high transition-all">
              View Original Resume
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CandidateAnalysis;
