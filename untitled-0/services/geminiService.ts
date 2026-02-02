
import { GoogleGenAI, Type } from "@google/genai";
import { SpeciesInfo } from "../types";

const FISH_ID_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    commonName: { type: Type.STRING },
    scientificName: { type: Type.STRING },
    family: { type: Type.STRING },
    habitat: { type: Type.STRING },
    diet: { type: Type.STRING },
    maxSize: { type: Type.STRING },
    funFact: { type: Type.STRING },
    careLevel: { type: Type.STRING, description: 'Easy, Moderate, or Expert' },
    reefSafe: { type: Type.BOOLEAN },
  },
  required: ["commonName", "scientificName", "family", "habitat", "funFact"],
};

export const identifyFish = async (base64Image: string): Promise<SpeciesInfo> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // 1. Core Identification with structured data
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
        { text: "Identify this tropical saltwater fish. Provide accurate species details including care level and reef safety." }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: FISH_ID_SCHEMA,
    }
  });

  const speciesData = JSON.parse(response.text) as SpeciesInfo;

  // 2. Grounding for additional resources
  try {
    const groundingResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide 3 reputable website links for more information about the fish species: ${speciesData.commonName} (${speciesData.scientificName}).`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const chunks = groundingResponse.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      speciesData.groundingLinks = chunks
        .filter(c => c.web)
        .map(c => ({ title: c.web!.title, uri: c.web!.uri }));
    }
  } catch (err) {
    console.error("Grounding failed", err);
  }

  return speciesData;
};
