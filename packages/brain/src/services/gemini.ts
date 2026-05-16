import { GoogleGenerativeAI } from "@google/generative-ai";
import { CanonicalProfile } from "@eve/shared/types";

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY not found in environment. Enrichment will use fallback.");
    }
    this.genAI = new GoogleGenerativeAI(apiKey || "");
    this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }

  async extractStructuredProfile(formInput: any): Promise<CanonicalProfile | null> {
    if (!process.env.GEMINI_API_KEY) return null;

    const prompt = `
      You are an expert recruitment and profile analyzer. 
      Convert the following manual form input into a high-quality canonical profile JSON.
      
      Input:
      ${JSON.stringify(formInput, null, 2)}
      
      Expected Output JSON Format:
      {
        "name": "string",
        "roles": ["string"],
        "skills": ["string"],
        "company_history": [{"company": "string", "role": "string", "duration": "string"}],
        "education": [{"institution": "string", "degree": "string", "year": "string"}],
        "summary": "string (concise 2-3 sentences)",
        "interests": ["string"]
      }

      Return ONLY valid JSON. Do not include markdown formatting or explanations.
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().trim();
      
      // Clean up markdown if Gemini wraps it
      const jsonString = text.replace(/```json|```/g, "").trim();
      return JSON.parse(jsonString) as CanonicalProfile;
    } catch (error) {
      console.error("Gemini enrichment failed:", error);
      return null;
    }
  }
}

export const geminiService = new GeminiService();
