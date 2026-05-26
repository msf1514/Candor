import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, User, ArrowRight, Mail, UserPlus } from 'lucide-react';
import { User as UserType } from '../types';

const ApplicantLogin = ({ onLogin }: { onLogin: (user: UserType) => void }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock auth for demo
    onLogin({
      id: "user1",
      name: isLogin ? "Elena Rodriguez" : name,
      email: email,
      role: 'applicant'
    });
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
          {isLogin ? <User size={32} /> : <UserPlus size={32} />}
        </div>
        <h1 className="text-3xl font-headline font-bold tracking-tight mb-2">
          {isLogin ? "Applicant Login" : "Create Account"}
        </h1>
        <p className="text-on-surface-variant">
          {isLogin 
            ? "Sign in to track your applications and view AI feedback." 
            : "Join Candor to get real-time AI insights on your career growth."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <AnimatePresence mode="wait">
          {!isLogin && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2 overflow-hidden"
            >
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
                <input 
                  required={!isLogin}
                  type="text"
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  placeholder="Elena Rodriguez"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
            <input 
              required
              type="email"
              className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              placeholder="elena@example.com"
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
          {isLogin ? "Sign In" : "Sign Up"} <ArrowRight size={18} />
        </button>

        <div className="text-center">
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-on-surface-variant"
          >
            {isLogin ? (
              <>Don't have an account? <span className="text-primary font-bold hover:underline">Sign up</span></>
            ) : (
              <>Already have an account? <span className="text-primary font-bold hover:underline">Log in</span></>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicantLogin;
