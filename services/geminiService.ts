import { GoogleGenAI, Type } from "@google/genai";
import { ContactInfo } from "../types";
import { CardLayout } from "../utils/imageHelper";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getCleanBase64 = (base64Image: string) => {
    return base64Image.includes('base64,') 
      ? base64Image.split('base64,')[1] 
      : base64Image;
};

export const detectCardLayout = async (base64Image: string): Promise<CardLayout> => {
  try {
    const cleanBase64 = getCleanBase64(base64Image);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64
            }
          },
          {
            text: "Detect the bounding box of the business card in this image. Also detect if the text is rotated (0, 90, 180, 270 degrees clockwise) relative to the image upright position. Return JSON."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ymin: { type: Type.NUMBER, description: "Normalized top coordinate (0-1)" },
            xmin: { type: Type.NUMBER, description: "Normalized left coordinate (0-1)" },
            ymax: { type: Type.NUMBER, description: "Normalized bottom coordinate (0-1)" },
            xmax: { type: Type.NUMBER, description: "Normalized right coordinate (0-1)" },
            rotation: { type: Type.NUMBER, description: "Rotation in degrees: 0, 90, 180, 270" }
          },
          required: ["ymin", "xmin", "ymax", "xmax", "rotation"]
        }
      }
    });

    if (!response.text) {
        // Fallback if detection fails
        return { ymin: 0, xmin: 0, ymax: 1, xmax: 1, rotation: 0 };
    }

    return JSON.parse(response.text) as CardLayout;
  } catch (error) {
    console.error("Layout Detection Error:", error);
    // Return full image if detection fails
    return { ymin: 0, xmin: 0, ymax: 1, xmax: 1, rotation: 0 };
  }
};

export const extractContactInfo = async (base64Image: string): Promise<ContactInfo> => {
  try {
    const cleanBase64 = getCleanBase64(base64Image);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64
            }
          },
          {
            text: "Analyze this business card image and extract the contact information into the specified JSON structure. Be precise with spelling. If a field is missing, leave it as an empty string."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            firstName: { type: Type.STRING },
            lastName: { type: Type.STRING },
            title: { type: Type.STRING },
            company: { type: Type.STRING },
            mobilePhone: { type: Type.STRING },
            workPhone: { type: Type.STRING },
            email: { type: Type.STRING },
            website: { type: Type.STRING },
            address: { type: Type.STRING }
          },
          required: ["firstName", "lastName", "company", "email"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No data returned from Gemini");
    }

    const data = JSON.parse(response.text) as ContactInfo;
    return data;
  } catch (error) {
    console.error("Gemini Extraction Error:", error);
    throw error;
  }
};
