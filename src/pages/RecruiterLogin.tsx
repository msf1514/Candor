import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, User, ArrowRight } from 'lucide-react';
import { User as UserType } from '../types';

const RecruiterLogin = ({ onLogin }: { onLogin: (user: UserType) => void }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock login
    onLogin({
      id: "recruiter1",
      name: "Sarah Chen",
      email: email,
      role: 'recruiter'
    });
    navigate('/recruiter/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Lock size={32} />
        </div>
        <h1 className="text-3xl font-headline font-bold tracking-tight mb-2">Recruiter Portal</h1>
        <p className="text-on-surface-variant">Sign in to manage your high-impact hiring pipeline.</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Work Email</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
            <input 
              required
              type="email"
              className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              placeholder="recruiter@candor.ai"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
            <input 
              required
              type="password"
              className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
        >
          Sign In <ArrowRight size={18} />
        </button>

        <div className="text-center">
          <a href="#" className="text-sm text-primary hover:underline">Forgot password?</a>
        </div>
      </form>

      <div className="mt-12 pt-8 border-t border-outline-variant text-center">
        <p className="text-sm text-on-surface-variant mb-4">New to Candor?</p>
        <button className="px-6 py-2 border border-outline-variant rounded-xl text-sm font-bold hover:bg-surface-container-low transition-all">
          Request Demo Access
        </button>
      </div>
    </div>
  );
};

export default RecruiterLogin;
