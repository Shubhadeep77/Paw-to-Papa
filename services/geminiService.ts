
import { GoogleGenAI, Modality } from "@google/genai";

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data,
      mimeType,
    },
  };
};

export const enhanceImage = async (base64Image: string, mimeType: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const imagePart = fileToGenerativePart(base64Image, mimeType);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          imagePart,
          { text: 'Slightly enhance this photo of a stray dog. Improve clarity, lighting, and focus on the animal to make it look clearer for a rescue app. Do not add any artistic effects. Keep it realistic.' },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    throw new Error("No enhanced image found in response.");
  } catch (error) {
    console.error("Error enhancing image with Gemini API:", error);
    throw error;
  }
};
