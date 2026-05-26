import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, MapPin, Clock, ChevronRight, Briefcase } from 'lucide-react';
import { Job } from '../types';
import { cn } from '../lib/utils';

const CandidateJobBoard = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  useEffect(() => {
    fetch('/api/jobs')
      .then(res => res.json())
      .then(setJobs);
  }, []);

  const departments = ['All', ...new Set(jobs.map(job => job.department))];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDepartment === 'All' || job.department === selectedDepartment;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-headline font-bold tracking-tight mb-6"
        >
          Find your next <span className="text-primary">tech role</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-on-surface-variant max-w-2xl mx-auto"
        >
          Candor matches your unique impact and growth to companies that value depth over keywords.
        </motion.p>
      </div>

      <div className="max-w-4xl mx-auto mb-12 space-y-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
          <input 
            type="text"
            placeholder="Search roles, departments, or skills..."
            className="w-full pl-12 pr-6 py-4 bg-surface-container-lowest border border-outline-variant rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => setSelectedDepartment(dept)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border",
                selectedDepartment === dept 
                  ? "bg-primary text-white border-primary shadow-md" 
                  : "bg-surface-container-low text-on-surface-variant border-outline-variant hover:border-primary/50"
              )}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredJobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link 
              to={`/job/${job.id}`}
              className="group relative block h-full bg-surface-container-lowest border border-outline-variant rounded-3xl overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all duration-500"
            >
              <div className="p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 bg-surface-container-high rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                    <Briefcase size={28} />
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-1">Salary Range</span>
                    <span className="text-sm font-bold text-on-surface">{job.salary}</span>
                  </div>
                </div>

                <div className="mb-auto">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded">
                      {job.department}
                    </span>
                    <span className="w-1 h-1 bg-on-surface-variant/30 rounded-full" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                      {job.location}
                    </span>
                  </div>
                  <h3 className="text-2xl font-headline font-bold tracking-tight mb-4 group-hover:text-primary transition-colors leading-tight">
                    {job.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant line-clamp-3 leading-relaxed mb-6">
                    {job.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-outline-variant flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                    <Clock size={12} /> {new Date(job.postedAt).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1 text-primary font-bold text-xs group-hover:translate-x-1 transition-transform">
                    View Details <ChevronRight size={14} />
                  </div>
                </div>
              </div>
              
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CandidateJobBoard;
