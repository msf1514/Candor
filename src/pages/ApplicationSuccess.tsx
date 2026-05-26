import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Briefcase } from 'lucide-react';

const ApplicationSuccess = () => {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8"
      >
        <CheckCircle2 size={40} />
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-4xl font-headline font-bold tracking-tight mb-4"
      >
        Application Submitted!
      </motion.h1>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-on-surface-variant mb-12"
      >
        We are now reviewing your profile for impact, growth, and depth. 
        You'll receive personalized feedback within 24 hours.
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <Link 
          to="/"
          className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
        >
          Browse More Jobs <Briefcase size={18} />
        </Link>
        <Link 
          to="/"
          className="px-8 py-4 bg-surface-container-high text-on-surface font-bold rounded-2xl hover:bg-surface-container-highest transition-all flex items-center gap-2"
        >
          Return Home <ArrowRight size={18} />
        </Link>
      </motion.div>
    </div>
  );
};

export default ApplicationSuccess;
