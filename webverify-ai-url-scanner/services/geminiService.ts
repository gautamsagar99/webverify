import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, ThreatLevel } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeUrlWithGemini = async (url: string): Promise<AnalysisResult> => {
  
  const prompt = `
    Act as a world-class cybersecurity analyst. Analyze the following URL for signs of phishing, fraud, typosquatting, or malicious intent.
    
    URL to analyze: "${url}"

    Evaluate based on:
    1. Structure (IP addresses, excessive subdomains, suspicious TLDs).
    2. Brand impersonation (typosquatting against major tech/banking brands).
    3. Obfuscation techniques (URL encoding, homograph attacks).
    4. Semantic legitimacy (does the domain name make sense for a genuine service?).

    Provide a trust score from 0 (Malicious) to 100 (Very Safe).
    Assign a threat level: SAFE, SUSPICIOUS, or MALICIOUS.
    Provide a concise summary for a non-technical user.
    List key indicators (e.g., "Uses a known high-risk TLD", "Mimics google.com", "Valid HTTPS structure").
    Estimate typosquatting likelihood.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            trustScore: { type: Type.INTEGER, description: "0-100 score, where 100 is safest." },
            threatLevel: { type: Type.STRING, enum: ["SAFE", "SUSPICIOUS", "MALICIOUS"] },
            summary: { type: Type.STRING, description: "A one-sentence summary of the analysis." },
            indicators: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "List of positive or negative findings." 
            },
            technicalDetails: {
              type: Type.OBJECT,
              properties: {
                isIpAddress: { type: Type.BOOLEAN },
                typosquattingLikelihood: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                hasSsl: { type: Type.BOOLEAN, description: "Does the URL string start with https?" }
              },
              required: ["isIpAddress", "typosquattingLikelihood", "hasSsl"]
            }
          },
          required: ["trustScore", "threatLevel", "summary", "indicators", "technicalDetails"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response from Gemini");
    }

    const data = JSON.parse(response.text);

    // Map string response to Enum
    let level = ThreatLevel.UNKNOWN;
    switch (data.threatLevel) {
      case "SAFE": level = ThreatLevel.SAFE; break;
      case "SUSPICIOUS": level = ThreatLevel.SUSPICIOUS; break;
      case "MALICIOUS": level = ThreatLevel.MALICIOUS; break;
    }

    return {
      url,
      trustScore: data.trustScore,
      threatLevel: level,
      summary: data.summary,
      indicators: data.indicators,
      technicalDetails: data.technicalDetails,
      timestamp: Date.now()
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze URL. Please ensure the URL is valid and try again.");
  }
};