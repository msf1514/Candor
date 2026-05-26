import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Upload, FileText, Send, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Job, User } from '../types';

interface ApplyFormProps {
  user: User | null;
}

const ApplyForm: React.FC<ApplyFormProps> = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.role === 'applicant' ? user.name : '',
    email: user?.role === 'applicant' ? user.email : '',
    phone: '',
    resumeUrl: '',
    whyFit: '',
    customFieldAnswers: {} as Record<string, string>
  });

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Mock file upload
      setFormData({ ...formData, resumeUrl: `https://storage.candor.ai/resumes/${file.name}` });
    }
  };

  useEffect(() => {
    const fetchJob = async () => {
      const res = await fetch(`/api/jobs/${id}`);
      if (res.ok) {
        const data = await res.json();
        setJob(data);
      }
    };
    fetchJob();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...formData, 
          jobId: id,
          applicantId: user?.id,
          candidateName: formData.name,
          candidateEmail: formData.email,
          candidatePhone: formData.phone,
        })
      });
      
      if (res.ok) {
        navigate('/success');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!job) return <div className="flex justify-center py-20">Loading application form...</div>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm font-bold uppercase tracking-wider"
      >
        <ArrowLeft size={16} /> Back to Job
      </button>

      <div className="mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tight mb-4">Apply for {job.title}</h1>
        <p className="text-on-surface-variant">
          Complete your application below. We'll review your background for impact and growth.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 space-y-6">
          <h2 className="text-xl font-headline font-bold">Personal Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Full Name</label>
              <input 
                required
                type="text"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="Elena Rodriguez"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Email Address</label>
              <input 
                required
                type="email"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="elena@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Phone Number</label>
              <input 
                required
                type="tel"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 space-y-6">
          <h2 className="text-xl font-headline font-bold">Professional Profile</h2>
          <div className="space-y-2">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Resume Document</label>
            <div className="relative group">
              <input 
                required
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={handleResumeUpload}
                accept=".pdf,.doc,.docx"
              />
              <div className="w-full px-4 py-8 bg-surface-container-low border border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center gap-2 group-hover:border-primary transition-all">
                <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
                  <Upload size={24} />
                </div>
                <p className="text-sm font-medium text-on-surface-variant">
                  {formData.resumeUrl ? formData.resumeUrl.split('/').pop() : "Click or drag to upload your resume"}
                </p>
                <p className="text-[10px] text-on-surface-variant/60 uppercase tracking-widest">PDF, DOCX up to 10MB</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Why are you a good fit?</label>
            <textarea 
              required
              rows={4}
              className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              placeholder="Tell us about your most impactful project..."
              value={formData.whyFit}
              onChange={e => setFormData({...formData, whyFit: e.target.value})}
            />
          </div>
        </div>

        {job.customFields && job.customFields.length > 0 && (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 space-y-6">
            <h2 className="text-xl font-headline font-bold">Additional Information</h2>
            <div className="space-y-6">
              {job.customFields.map(field => (
                <div key={field.id} className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                    {field.label} {field.required && <span className="text-error">*</span>}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea 
                      required={field.required}
                      rows={3}
                      className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      value={formData.customFieldAnswers[field.label] || ''}
                      onChange={e => setFormData({
                        ...formData, 
                        customFieldAnswers: { ...formData.customFieldAnswers, [field.label]: e.target.value }
                      })}
                    />
                  ) : (
                    <input 
                      required={field.required}
                      type={field.type}
                      className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                      value={formData.customFieldAnswers[field.label] || ''}
                      onChange={e => setFormData({
                        ...formData, 
                        customFieldAnswers: { ...formData.customFieldAnswers, [field.label]: e.target.value }
                      })}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <button 
          disabled={isSubmitting}
          type="submit"
          className="w-full py-5 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50 text-lg"
        >
          {isSubmitting ? "Submitting your application..." : (
            <>
              Submit Application <Send size={20} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ApplyForm;
