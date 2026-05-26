import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Clock, Briefcase, CheckCircle2, ChevronRight } from 'lucide-react';
import { Job } from '../types';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);

  useEffect(() => {
    fetch(`/api/jobs/${id}`)
      .then(res => res.json())
      .then(setJob);
  }, [id]);

  if (!job) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-8"
      >
        <ArrowLeft size={18} /> Back to jobs
      </button>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl overflow-hidden shadow-sm">
        <div className="p-8 md:p-12 border-b border-outline-variant bg-surface-container-low/30">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full">
                  {job.department}
                </span>
                <span className="text-sm text-on-surface-variant flex items-center gap-1">
                  <Clock size={14} /> Posted {new Date(job.postedAt).toLocaleDateString()}
                </span>
              </div>
              <h1 className="text-4xl font-headline font-bold tracking-tight mb-2">{job.title}</h1>
              <div className="flex items-center gap-4 text-on-surface-variant">
                <span className="flex items-center gap-1"><MapPin size={16} /> {job.location}</span>
                <span className="w-1 h-1 bg-on-surface-variant/30 rounded-full" />
                <span className="font-medium text-on-surface">{job.salary}</span>
              </div>
            </div>
            <Link 
              to={`/job/${job.id}/apply`}
              className="px-8 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 text-center"
            >
              Apply Now
            </Link>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-12">
          <section>
            <h2 className="text-2xl font-headline font-bold mb-4">The Opportunity</h2>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              {job.description}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-headline font-bold mb-6">Key Responsibilities</h2>
            <div className="grid gap-6">
              {job.responsibilities.map((resp, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 text-primary">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface">{resp.title}</h3>
                    <p className="text-on-surface-variant">{resp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-headline font-bold mb-6">Technical Stack & Skills</h2>
            <div className="flex flex-wrap gap-3">
              {job.skills.map(skill => (
                <span key={skill} className="px-4 py-2 bg-surface-container-high border border-outline-variant rounded-xl text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <div className="pt-8 border-t border-outline-variant flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-sm text-on-surface-variant">
              Interested in this role? Apply now to get personalized feedback on your fit.
            </div>
            <Link 
              to={`/job/${job.id}/apply`}
              className="flex items-center gap-2 text-primary font-bold hover:underline"
            >
              Start Application <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
