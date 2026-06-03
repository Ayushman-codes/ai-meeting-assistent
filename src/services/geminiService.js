import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export const generateMeetingSummary = async (transcript) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are an AI meeting assistant.

Analyze the transcript and provide:

# Executive Summary

# Key Decisions

# Action Items

# Risks

# Next Steps

Transcript:

${transcript}
`,
    });

    return response.text;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
