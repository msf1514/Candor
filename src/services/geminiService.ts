import { GoogleGenAI, Type } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAIClient() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY is missing from the environment. " +
        "Please ensure it is set under Settings > Secrets in the AI Studio editor, or configured in your environment."
      );
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

export async function analyzeCandidate(resumeText: string, jobDescription: string) {
  const ai = getAIClient();
  const model = "gemini-3.5-flash";
  
  const prompt = `
    Analyze the following resume against the job description. 
    Focus on evidence of real impact, career growth trajectory, and depth of relevant experience.
    Do not just match keywords.
    
    Job Description:
    ${jobDescription}
    
    Resume / Profile Context:
    ${resumeText}
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.INTEGER, description: "Overall score from 0-100" },
          summary: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          impact: { type: Type.STRING, description: "Evidence of real impact" },
          growth: { type: Type.STRING, description: "Career growth trajectory" },
          depth: { type: Type.STRING, description: "Depth of relevant experience" },
          feedback: { type: Type.STRING, description: "Personalized feedback for the candidate if rejected" }
        },
        required: ["score", "summary", "strengths", "weaknesses", "impact", "growth", "depth", "feedback"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}

export async function generatePersonalizedEmail(
  candidateName: string,
  candidateEmail: string,
  jobTitle: string,
  companyName: string,
  type: 'shortlist' | 'review' | 'rejection',
  aiAnalysisSummary: string,
  personalizedFeedback: string
) {
  const ai = getAIClient();
  const model = "gemini-3.5-flash";

  const prompt = `
    You are the recruitment communications manager at ${companyName}.
    Write a highly professional, human, and modern email to candidate ${candidateName} (${candidateEmail}) who applied for the ${jobTitle} role.

    Email Type: ${type.toUpperCase()}
    
    Context Details:
    - Candidate Match Analysis: "${aiAnalysisSummary}"
    - Specific growth or development feedback for candidate: "${personalizedFeedback}"

    Instructions:
    1. If the type is 'shortlist', write an outstanding email inviting them to a technical screen and expressing genuine excitement about their strong accomplishments. Keep it welcoming.
    2. If the type is 'review', write an email letting them know their application was successfully received and is undergoing active human review. Keep it warm.
    3. If the type is 'rejection', write an extremely empathetic and supportive email. Do not sound copy-pasted or robotic. Share the specific personal feedback/growth advice ("${personalizedFeedback}") as coaching to help them grow.
    
    Make sure the tone is clean, respectful, encouraging, and has standard signature blocks but no placeholders. Return a JSON object with 'subject' and 'body' fields.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          subject: { type: Type.STRING },
          body: { type: Type.STRING }
        },
        required: ["subject", "body"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
