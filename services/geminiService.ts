import { GoogleGenAI, Modality } from "@google/genai";
import { ImageFile } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function virtualTryOn(
  modelImage: ImageFile,
  garmentImage: ImageFile
): Promise<string> {
  const model = 'gemini-2.5-flash-image-preview';

  const prompt = `
    Analyze the first image to identify the person (the model).
    Analyze the second image to identify the clothing item (the garment).
    Generate a new, photorealistic image where the person from the first image is wearing the clothing item from the second image.
    Crucially, maintain the person's original pose, body shape, and the background from the first image.
    The garment should be realistically adapted to fit the person's body and pose.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: modelImage.base64,
              mimeType: modelImage.mimeType,
            },
          },
          {
            inlineData: {
              data: garmentImage.base64,
              mimeType: garmentImage.mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    if (
      response.candidates &&
      response.candidates.length > 0 &&
      response.candidates[0].content &&
      response.candidates[0].content.parts
    ) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
          return part.inlineData.data;
        }
      }
    }

    throw new Error('No image was generated in the response.');

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error('An unknown error occurred while communicating with the Gemini API.');
  }
}
