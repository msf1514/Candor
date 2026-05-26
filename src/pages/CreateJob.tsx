import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PlusCircle, Target, Layers, AlertCircle, Save, Trash2, Plus } from 'lucide-react';
import { CustomField } from '../types';

const CreateJob = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    salary: '',
    description: '',
    shortlistThreshold: 85,
    reviewThreshold: 45,
    skills: '',
    jdUrl: ''
  });

  const [customFields, setCustomFields] = useState<CustomField[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Mock file upload
      setFormData({ ...formData, jdUrl: `https://storage.candor.ai/jds/${file.name}` });
    }
  };

  const addCustomField = () => {
    const newField: CustomField = {
      id: Math.random().toString(36).substr(2, 9),
      label: '',
      type: 'text',
      required: true
    };
    setCustomFields([...customFields, newField]);
  };

  const removeCustomField = (id: string) => {
    setCustomFields(customFields.filter(f => f.id !== id));
  };

  const updateCustomField = (id: string, updates: Partial<CustomField>) => {
    setCustomFields(customFields.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()),
        customFields,
        responsibilities: [
          { title: "Core Responsibility", description: "Define the primary impact areas for this role." }
        ]
      })
    });
    if (res.ok) navigate('/recruiter/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-headline font-bold tracking-tight mb-2">Create New Opening</h1>
        <p className="text-on-surface-variant">Define the role and set the AI screening thresholds.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        <section className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 space-y-6">
          <h2 className="text-xl font-headline font-bold flex items-center gap-2">
            <PlusCircle className="text-primary" size={20} /> Role Details
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Job Title</label>
              <input 
                required
                type="text"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                placeholder="e.g. Senior Product Designer"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Department</label>
              <input 
                required
                type="text"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                placeholder="e.g. Design"
                value={formData.department}
                onChange={e => setFormData({...formData, department: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Location</label>
              <input 
                required
                type="text"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                placeholder="e.g. Remote / New York"
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Salary Range</label>
              <input 
                required
                type="text"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                placeholder="e.g. $120k - $160k"
                value={formData.salary}
                onChange={e => setFormData({...formData, salary: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Description</label>
            <textarea 
              required
              rows={6}
              className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
              placeholder="Describe the role and the impact the candidate will have..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Required Skills (Comma separated)</label>
            <input 
              type="text"
              className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
              placeholder="React, TypeScript, Figma, System Design"
              value={formData.skills}
              onChange={e => setFormData({...formData, skills: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Job Description Document (Optional)</label>
            <div className="relative group">
              <input 
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={handleFileUpload}
                accept=".pdf,.doc,.docx"
              />
              <div className="w-full px-4 py-6 bg-surface-container-low border border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center gap-2 group-hover:border-primary transition-all">
                <div className="w-10 h-10 bg-surface-container-high rounded-full flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
                  <Plus size={20} />
                </div>
                <p className="text-sm font-medium text-on-surface-variant">
                  {formData.jdUrl ? formData.jdUrl.split('/').pop() : "Click or drag to upload JD document"}
                </p>
                <p className="text-[10px] text-on-surface-variant/60 uppercase tracking-widest">PDF, DOCX up to 10MB</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold flex items-center gap-2">
              <Layers className="text-primary" size={20} /> Application Form Fields
            </h2>
            <button 
              type="button"
              onClick={addCustomField}
              className="px-4 py-2 bg-primary/10 text-primary text-xs font-bold rounded-lg hover:bg-primary/20 transition-all flex items-center gap-2"
            >
              <Plus size={14} /> Add Custom Field
            </button>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant opacity-60">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Standard Fields (Required)</p>
              <div className="flex flex-wrap gap-2">
                {['Full Name', 'Email Address', 'Phone Number', 'Resume Content', 'Why are you a good fit?'].map(f => (
                  <span key={f} className="px-3 py-1 bg-surface-container-high rounded-md text-xs font-medium">{f}</span>
                ))}
              </div>
            </div>

            <AnimatePresence>
              {customFields.map((field, index) => (
                <motion.div 
                  key={field.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant flex flex-col md:flex-row gap-4 items-end"
                >
                  <div className="flex-1 space-y-2 w-full">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Field Label</label>
                    <input 
                      required
                      type="text"
                      className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                      placeholder="e.g. Portfolio Link"
                      value={field.label}
                      onChange={e => updateCustomField(field.id, { label: e.target.value })}
                    />
                  </div>
                  <div className="w-full md:w-40 space-y-2">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Field Type</label>
                    <select 
                      className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                      value={field.type}
                      onChange={e => updateCustomField(field.id, { type: e.target.value as any })}
                    >
                      <option value="text">Short Text</option>
                      <option value="textarea">Long Text</option>
                      <option value="number">Number</option>
                      <option value="email">Email</option>
                      <option value="tel">Phone</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-4 h-10">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox"
                        className="w-4 h-4 accent-primary"
                        checked={field.required}
                        onChange={e => updateCustomField(field.id, { required: e.target.checked })}
                      />
                      <span className="text-xs font-medium">Required</span>
                    </label>
                    <button 
                      type="button"
                      onClick={() => removeCustomField(field.id)}
                      className="p-2 text-error hover:bg-error/10 rounded-lg transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold flex items-center gap-2">
              <Target className="text-primary" size={20} /> AI Screening Thresholds
            </h2>
            <div className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              Powered by Candor AI
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="font-bold text-on-surface">Shortlist Threshold</label>
                <span className="px-3 py-1 bg-primary text-white text-sm font-bold rounded-lg">{formData.shortlistThreshold}%</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                className="w-full accent-primary"
                value={formData.shortlistThreshold}
                onChange={e => setFormData({...formData, shortlistThreshold: parseInt(e.target.value)})}
              />
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Candidates scoring above this will be automatically moved to the <span className="text-primary font-bold">Shortlist</span>.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="font-bold text-on-surface">Review Threshold</label>
                <span className="px-3 py-1 bg-orange-500 text-white text-sm font-bold rounded-lg">{formData.reviewThreshold}%</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                className="w-full accent-orange-500"
                value={formData.reviewThreshold}
                onChange={e => setFormData({...formData, reviewThreshold: parseInt(e.target.value)})}
              />
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Candidates scoring between this and the shortlist threshold will be moved to the <span className="text-orange-500 font-bold">Review Queue</span>.
              </p>
            </div>
          </div>

          <div className="p-4 bg-surface-container-low rounded-2xl flex gap-4 items-start">
            <AlertCircle className="text-on-surface-variant shrink-0" size={20} />
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Candidates scoring below {formData.reviewThreshold}% will be automatically rejected with personalized AI feedback explaining how they can improve their profile for future roles.
            </p>
          </div>
        </section>

        <div className="flex justify-end gap-4">
          <button 
            type="button"
            onClick={() => navigate(-1)}
            className="px-8 py-4 bg-surface-container-high text-on-surface font-bold rounded-2xl hover:bg-surface-container-highest transition-all"
          >
            Cancel
          </button>
          <button 
            type="submit"
            className="px-12 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            <Save size={20} /> Publish Opening
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateJob;
