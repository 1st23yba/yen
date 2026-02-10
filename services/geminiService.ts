
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is not configured.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBrandingAdvice = async (businessName: string, niche: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Give me a catchy slogan and one powerful marketing recommendation for a business called "${businessName}" in the "${niche}" industry.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          slogan: { type: Type.STRING },
          recommendation: { type: Type.STRING }
        },
        required: ["slogan", "recommendation"]
      }
    }
  });

  // response.text is a property, not a method
  return JSON.parse(response.text || '{}');
};

export const chatWithAssistant = async (history: {role: 'user' | 'model', parts: {text: string}[]}[], message: string) => {
  const ai = getAIClient();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    // Pass history to maintain conversational context
    history,
    config: {
      systemInstruction: "You are the Nexus AI Assistant. Your job is to help visitors understand the services of Nexus, which include AI integration, web development, and digital marketing. Be professional, friendly, and concise.",
    }
  });

  const response = await chat.sendMessage({ message });
  // Access response.text as a property
  return response.text;
};
