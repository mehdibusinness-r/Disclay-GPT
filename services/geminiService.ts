
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateAIResponse = async (
  prompt: string, 
  imageInBase64?: string,
  useSearch: boolean = true
) => {
  const model = 'gemini-3-flash-preview';
  
  const contents: any[] = [];
  const parts: any[] = [];

  if (imageInBase64) {
    parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: imageInBase64.split(',')[1] || imageInBase64
      }
    });
  }
  
  parts.push({ text: prompt });
  
  const response = await ai.models.generateContent({
    model: model,
    contents: { parts },
    config: {
      tools: useSearch ? [{ googleSearch: {} }] : undefined,
      systemInstruction: "You are Disclay GPT, a world-class professional AI assistant. You speak all world languages fluently. You excel at solving academic exercises, exams, and fixing errors in code or text. Provide fast, reliable, and detailed answers. When using web search, cite your sources. Maintain a helpful and professional tone in Arabic and English primarily.",
    },
  });

  const text = response.text || "لم يتمكن الذكاء الاصطناعي من توليد رد.";
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
    title: chunk.web?.title || "مصدر",
    url: chunk.web?.uri || "#"
  })) || [];

  return { text, sources };
};

export const generateAIImage = async (prompt: string) => {
  // Using gemini-2.5-flash-image for high-quality professional generation
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: `Professional high-quality realistic image of: ${prompt}. High resolution, 4k, artistic lighting, detailed textures.` }]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  let imageUrl = "";
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  return imageUrl;
};
