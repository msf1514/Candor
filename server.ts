import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { analyzeCandidate, generatePersonalizedEmail } from "./src/services/geminiService";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json());

  // Mock Database (In-memory for now, but structured for expansion)
  let jobs = [
    {
      id: "1",
      title: "Senior Software Architect",
      department: "Engineering",
      location: "San Francisco, CA (Remote Friendly)",
      salary: "$190k – $250k",
      postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      description: "At Candor, we are redefining how professional networks function through high-integrity data systems. We need an architect who can lead our core infrastructure scaling.",
      responsibilities: [
        { title: "Distributed System Design", description: "Design and oversee the implementation of microservices." },
        { title: "Technical Leadership", description: "Lead the adoption of modern technologies across our React, Node.js stack." }
      ],
      skills: ["React & TypeScript", "Node.js / NestJS", "PostgreSQL & Redis", "Kubernetes"],
      shortlistThreshold: 85,
      reviewThreshold: 45,
      status: "active",
      customFields: [
        { id: "cf1", label: "Portfolio Link", type: "text", required: true },
        { id: "cf2", label: "Years of Experience with Distributed Systems", type: "number", required: true }
      ]
    },
    {
      id: "2",
      title: "Cloud Infrastructure Architect",
      department: "Engineering",
      location: "Austin, TX",
      salary: "$170k – $230k",
      postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Designing scalable Kubernetes clusters and automated CI/CD pipelines for high-traffic applications.",
      responsibilities: [],
      skills: ["Kubernetes", "Terraform", "Go"],
      shortlistThreshold: 80,
      reviewThreshold: 50,
      status: "active",
      customFields: []
    },
    {
      id: "3",
      title: "Lead Product Designer",
      department: "Design",
      location: "New York, NY",
      salary: "$150k – $210k",
      postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      description: "We are looking for a designer who understands that design is about how it works, not just how it looks. You will lead our UI/UX strategy.",
      responsibilities: [],
      skills: ["Figma", "Design Systems", "Prototyping"],
      shortlistThreshold: 85,
      reviewThreshold: 45,
      status: "active",
      customFields: [{ id: "cf3", label: "Link to Case Study", type: "text", required: true }]
    },
    {
      id: "4",
      title: "Backend Engineer (Node.js)",
      department: "Engineering",
      location: "Remote",
      salary: "$130k – $180k",
      postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Build robust APIs and microservices that power our AI screening engine.",
      responsibilities: [],
      skills: ["Node.js", "TypeScript", "PostgreSQL"],
      shortlistThreshold: 75,
      reviewThreshold: 40,
      status: "active",
      customFields: []
    },
    {
      id: "5",
      title: "AI Research Scientist",
      department: "Data Science",
      location: "San Francisco, CA",
      salary: "$200k – $300k",
      postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Improve our proprietary scoring algorithms to better detect evidence of impact in resumes.",
      responsibilities: [],
      skills: ["Python", "PyTorch", "NLP", "LLMs"],
      shortlistThreshold: 90,
      reviewThreshold: 60,
      status: "active",
      customFields: [{ id: "cf4", label: "Link to Publications", type: "text", required: false }]
    },
    {
      id: "6",
      title: "Customer Success Manager",
      department: "Operations",
      location: "Chicago, IL",
      salary: "$90k – $130k",
      postedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Help our recruiter partners get the most out of Candor's AI insights.",
      responsibilities: [],
      skills: ["CRM", "Communication", "Problem Solving"],
      shortlistThreshold: 70,
      reviewThreshold: 35,
      status: "active",
      customFields: []
    },
    {
      id: "7",
      title: "Frontend Developer (React)",
      department: "Engineering",
      location: "Remote",
      salary: "$120k – $170k",
      postedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Craft beautiful, responsive, and high-performance user interfaces for our recruiter dashboard.",
      responsibilities: [],
      skills: ["React", "Tailwind CSS", "Framer Motion"],
      shortlistThreshold: 80,
      reviewThreshold: 45,
      status: "active",
      customFields: []
    },
    {
      id: "8",
      title: "Sales Executive",
      department: "Sales",
      location: "London, UK",
      salary: "£80k – £120k + Commission",
      postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Drive revenue growth by introducing Candor to mid-size companies across Europe.",
      responsibilities: [],
      skills: ["B2B Sales", "Negotiation", "Lead Generation"],
      shortlistThreshold: 75,
      reviewThreshold: 40,
      status: "active",
      customFields: []
    },
    {
      id: "9",
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Remote",
      salary: "$140k – $190k",
      postedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Maintain our cloud infrastructure and ensure 99.9% uptime for our AI services.",
      responsibilities: [],
      skills: ["AWS", "Docker", "CI/CD"],
      shortlistThreshold: 80,
      reviewThreshold: 50,
      status: "active",
      customFields: []
    },
    {
      id: "10",
      title: "Content Marketing Manager",
      department: "Marketing",
      location: "Remote",
      salary: "$100k – $140k",
      postedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Tell the story of how Candor is fixing the broken recruitment industry.",
      responsibilities: [],
      skills: ["Copywriting", "SEO", "Social Media"],
      shortlistThreshold: 70,
      reviewThreshold: 30,
      status: "active",
      customFields: []
    },
    {
      id: "11",
      title: "QA Automation Engineer",
      department: "Engineering",
      location: "Remote",
      salary: "$110k – $150k",
      postedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Ensure the reliability of our platform through automated testing suites.",
      responsibilities: [],
      skills: ["Cypress", "Jest", "Automation"],
      shortlistThreshold: 75,
      reviewThreshold: 40,
      status: "active",
      customFields: []
    },
    {
      id: "12",
      title: "HR Operations Lead",
      department: "Operations",
      location: "San Francisco, CA",
      salary: "$130k – $170k",
      postedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      description: "Manage our internal hiring and culture as we scale from 20 to 100 people.",
      responsibilities: [],
      skills: ["HR Strategy", "Compliance", "Culture"],
      shortlistThreshold: 80,
      reviewThreshold: 50,
      status: "active",
      customFields: []
    }
  ];

  let applications = [
    {
      id: "app1",
      jobId: "1",
      applicantId: "user1",
      candidateName: "Elena Rodriguez",
      candidateEmail: "elena@example.com",
      candidatePhone: "+1 (555) 123-4567",
      score: 92,
      status: "shortlisted",
      appliedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      aiAnalysis: {
        summary: "Exceptional technical depth in distributed systems. Elena has led several distributed systems migration projects with vertical growth patterns.",
        strengths: ["Distributed systems migration expert (Nexus)", "Strong focus on business KPIs and system latency"],
        weaknesses: ["Limited experience with long-term debt cycles"],
        impact: "Elena demonstrated exceptional ownership in her most recent role at Nexus Systems. She was the primary architect behind a system migration that reduced latency by 40% for 2M daily active users.",
        growth: "The trajectory is vertical but accelerated. She moved from Junior to Senior Architect in just 3.5 years.",
        depth: "Expert-level proficiency in distributed systems and Cloud-native patterns.",
        feedback: "Your experience with high-scale migrations is top-tier. To reach the next level, consider documenting your architectural decision-making frameworks."
      },
      customFieldAnswers: {
        "Portfolio Link": "https://elena.design",
        "Years of Experience with Distributed Systems": "8"
      }
    },
    {
      id: "app2",
      jobId: "1",
      applicantId: "user2",
      candidateName: "Marcus Chen",
      candidateEmail: "marcus@example.com",
      candidatePhone: "+1 (555) 987-6543",
      score: 65,
      status: "review",
      appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      aiAnalysis: {
        summary: "Solid backend foundations but lacks the specific high-scale architectural experience required for this senior role.",
        strengths: ["Strong Node.js fundamentals", "Good team collaboration signals"],
        weaknesses: ["Lacks distributed systems experience", "Growth trajectory is linear"],
        impact: "Marcus has consistently delivered features on time, but the evidence of high-level system impact is missing.",
        growth: "Steady growth over 5 years, but hasn't yet taken on lead architectural responsibilities.",
        depth: "Strong in application-level logic, but shallow in infrastructure and systems design.",
        feedback: "You have a great foundation in Node.js. To move into architectural roles, try taking ownership of cross-service communication patterns in your next project."
      },
      customFieldAnswers: {
        "Portfolio Link": "https://github.com/mchen",
        "Years of Experience with Distributed Systems": "2"
      }
    },
    {
        id: "app3",
        jobId: "3",
        applicantId: "user1",
        candidateName: "Elena Rodriguez",
        candidateEmail: "elena@example.com",
        candidatePhone: "+1 (555) 123-4567",
        score: 88,
        status: "shortlisted",
        appliedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        aiAnalysis: {
          summary: "Strong design thinking and systems approach. Elena bridges the gap between design and engineering effectively.",
          strengths: ["Systems thinking", "Technical design implementation"],
          weaknesses: ["Visual polish could be more experimental"],
          impact: "Led the redesign of the Nexus dashboard, resulting in a 25% increase in user engagement.",
          growth: "Consistently taking on more strategic design responsibilities.",
          depth: "Deep understanding of design systems and accessibility.",
          feedback: "Your systems approach is excellent. For this role, focus on showcasing more of your early-stage discovery work."
        },
        customFieldAnswers: {
          "Link to Case Study": "https://elena.design/nexus-redesign"
        }
    }
  ];

  let sentEmails: any[] = [
    {
      id: "email1",
      applicationId: "app1",
      recipientEmail: "elena@example.com",
      recipientName: "Elena Rodriguez",
      subject: "Invitation to Interview: Senior Software Architect at Candor Partners",
      body: `Hi Elena,\n\nThank you for your application to our Senior Software Architect opening at Candor. We were exceptionally impressed with your distributed systems migration expertise and your leadership trajectory.\n\nWe would love to schedule a 30-minute technical session to discuss our system architecture scaling plans. Please let us know your availability next week.\n\nBest regards,\nCandor Partners Hiring Team`,
      sentAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      type: "shortlist"
    }
  ];

  async function triggerCandidateEmail(appData: any, jobData: any, type: 'shortlist' | 'review' | 'rejection') {
    try {
      console.log(`Generating email for ${appData.candidateName} (${type})...`);
      const emailContent = await generatePersonalizedEmail(
        appData.candidateName,
        appData.candidateEmail,
        jobData.title,
        "Candor", // Company name
        type,
        appData.aiAnalysis.summary,
        appData.aiAnalysis.feedback || "Continue to build deep expertise in your field."
      );
      
      const newEmail = {
        id: Math.random().toString(36).substr(2, 9),
        applicationId: appData.id,
        recipientEmail: appData.candidateEmail,
        recipientName: appData.candidateName,
        subject: emailContent.subject || `Update regarding your application for ${jobData.title}`,
        body: emailContent.body || `Hello ${appData.candidateName},\n\nWe have updated your status to ${type} for ${jobData.title}.`,
        sentAt: new Date().toISOString(),
        type
      };
      
      sentEmails.push(newEmail);
      console.log(`[Email Sent Success] To: ${appData.candidateEmail} | Type: ${type} | Subject: ${newEmail.subject}`);
      return newEmail;
    } catch (err) {
      console.error("Failed to generate/send personalized email via Gemini:", err);
    }
  }

  // API Routes
  app.get("/api/jobs", (req, res) => {
    res.json(jobs);
  });

  app.get("/api/jobs/:id", (req, res) => {
    const job = jobs.find(j => j.id === req.params.id);
    if (job) res.json(job);
    else res.status(404).json({ error: "Job not found" });
  });

  app.post("/api/jobs", (req, res) => {
    const newJob = { ...req.body, id: Math.random().toString(36).substr(2, 9), postedAt: new Date().toISOString(), status: "active" };
    jobs.push(newJob);
    res.json(newJob);
  });

  app.get("/api/applications", (req, res) => {
    const { applicantId } = req.query;
    if (applicantId) {
      return res.json(applications.filter(a => a.applicantId === applicantId));
    }
    res.json(applications);
  });

  app.get("/api/emails", (req, res) => {
    const { applicantEmail, applicationId } = req.query;
    let filtered = sentEmails;
    if (applicantEmail) {
      filtered = filtered.filter(e => e.recipientEmail.toLowerCase() === (applicantEmail as string).toLowerCase());
    }
    if (applicationId) {
      filtered = filtered.filter(e => e.applicationId === applicationId);
    }
    res.json(filtered);
  });

  app.post("/api/applications", async (req, res) => {
    const { jobId, candidateName, candidateEmail, candidatePhone, resumeUrl, whyFit, customFieldAnswers, applicantId } = req.body;
    
    try {
      const job = jobs.find(j => j.id === jobId);
      if (!job) return res.status(404).json({ error: "Job not found" });

      // Build a rich, fully dynamic resume profile using actual applicant-submitted fields
      const formattedCustomFields = customFieldAnswers 
        ? Object.entries(customFieldAnswers).map(([k, v]) => `${k}: ${v}`).join("\n") 
        : "None";

      const dynamicResumeText = `
        Candidate Name: ${candidateName}
        Candidate Email: ${candidateEmail}
        Uploaded Resume Document Filename: ${resumeUrl ? resumeUrl.split('/').pop() : 'Direct_Resume_Document.pdf'}
        
        Why the Candidate is a perfect fit (direct statement):
        "${whyFit || 'Not provided'}"
        
        Answers to Screening & Custom Questions:
        ${formattedCustomFields}
        
        Relevant target coordinates:
        Target Role: ${job.title}
        Target department: ${job.department}
        Expected keys/attributes: ${job.skills.join(', ')}
      `;

      console.log(`Analyzing candidate ${candidateName} with Gemini...`);

      // Call Gemini to score the resume dynamically with real applicant info
      const analysis = await analyzeCandidate(dynamicResumeText, job.description);
      
      let status = "rejected";
      if (analysis.score >= job.shortlistThreshold) status = "shortlisted";
      else if (analysis.score >= job.reviewThreshold) status = "review";

      const newApp = {
        id: Math.random().toString(36).substr(2, 9),
        jobId,
        applicantId: applicantId || "user-guest",
        candidateName,
        candidateEmail,
        candidatePhone,
        resumeUrl,
        whyFit,
        score: analysis.score,
        status,
        appliedAt: new Date().toISOString(),
        customFieldAnswers,
        aiAnalysis: {
          summary: analysis.summary,
          strengths: analysis.strengths,
          weaknesses: analysis.weaknesses,
          impact: analysis.impact,
          growth: analysis.growth,
          depth: analysis.depth,
          feedback: analysis.feedback
        }
      };
      
      applications.push(newApp as any);

      // Trigger automatic emailing based on calculated application state
      const targetEmailType = status === 'shortlisted' ? 'shortlist' : (status === 'review' ? 'review' : 'rejection');
      await triggerCandidateEmail(newApp, job, targetEmailType);

      res.json(newApp);
    } catch (err) {
      console.error("Analysis or emailing failed:", err);
      // Fallback if AI fails
      res.status(500).json({ error: "Failed to process application" });
    }
  });

  app.patch("/api/applications/:id", async (req, res) => {
    const appIndex = applications.findIndex(a => a.id === req.params.id);
    if (appIndex > -1) {
      const oldStatus = applications[appIndex].status;
      applications[appIndex] = { ...applications[appIndex], ...req.body };
      
      // If the recruiter has changed the status of the candidate, trigger a new email!
      if (req.body.status && req.body.status !== oldStatus) {
        const app = applications[appIndex];
        const job = jobs.find(j => j.id === app.jobId);
        if (job) {
          const type = req.body.status === 'shortlisted' ? 'shortlist' : 'rejection';
          await triggerCandidateEmail(app, job, type);
        }
      }
      
      res.json(applications[appIndex]);
    } else {
      res.status(404).json({ error: "Application not found" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
