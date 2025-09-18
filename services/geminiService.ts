
import { GoogleGenAI, Type } from "@google/genai";
import type { PlantInfo } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    tenLoaiCay: {
      type: Type.STRING,
      description: "Tên của loại cây trong hình ảnh."
    },
    hinhThucGieoTrong: {
      type: Type.STRING,
      description: "Các hình thức gieo trồng phổ biến của loại cây đó, ví dụ: trồng bằng hạt, củ, cây con, giâm cành, chiết cành..."
    },
  },
  required: ["tenLoaiCay", "hinhThucGieoTrong"],
};

export async function identifyPlant(base64Image: string, mimeType: string): Promise<PlantInfo> {
  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: "Dựa vào hình ảnh này, hãy cho biết tên loại cây trồng và hình thức gieo trồng phổ biến. Trả về kết quả dưới dạng JSON.",
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });
    
    const jsonString = response.text;
    const parsedJson = JSON.parse(jsonString);
    
    // Type guard to ensure the parsed object matches PlantInfo
    if (typeof parsedJson.tenLoaiCay === 'string' && typeof parsedJson.hinhThucGieoTrong === 'string') {
        return parsedJson as PlantInfo;
    } else {
        throw new Error("API response does not match the expected format.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get a valid response from the Gemini API.");
  }
}
