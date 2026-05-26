export interface User {
  id: string;
  name: string;
  email: string;
  role: 'recruiter' | 'applicant';
}

export interface CustomField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'email' | 'tel';
  required: boolean;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  salary: string;
  postedAt: string;
  description: string;
  responsibilities: { title: string; description: string }[];
  skills: string[];
  shortlistThreshold: number;
  reviewThreshold: number;
  status: 'active' | 'expiring' | 'closed';
  customFields?: CustomField[];
  jdUrl?: string;
}

export interface Application {
  id: string;
  jobId: string;
  applicantId?: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  score: number;
  status: 'shortlisted' | 'review' | 'rejected';
  appliedAt: string;
  aiAnalysis: {
    summary: string;
    strengths: string[];
    weaknesses: string[];
    impact: string;
    growth: string;
    depth: string;
    feedback?: string;
  };
  customFieldAnswers?: Record<string, string | number>;
  internalRemark?: string;
  resumeUrl?: string;
}
