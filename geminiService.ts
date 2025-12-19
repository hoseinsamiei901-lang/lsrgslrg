
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Strictly follow initialization guidelines for GoogleGenAI
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAgeIdea = async (habit: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `کاربر عادت دارد ${habit}. یک "اگه" (تعهد کوچک) برای صرفه‌جویی در انرژی پیشنهاد بده که خروجی آن به صورت JSON باشد.
      فیلدها: title (عنوان جذاب فارسی), description (توضیح کوتاه), coinReward (عدد پاداش), impact (تاثیر زیست محیطی)`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            coinReward: { type: Type.NUMBER },
            impact: { type: Type.STRING },
          },
          required: ["title", "description", "coinReward", "impact"]
        }
      }
    });
    // Fix: Access text as a property and handle potential undefined
    const text = response.text || "{}";
    return JSON.parse(text.trim());
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const calculateImpact = async (value: number, type: string) => {
    // Conceptual calculation tool via AI
    const prompt = `اگه یک فرد ${value} ${type === 'water' ? 'لیتر آب' : 'کیلووات برق'} صرفه‌جویی کنه، این معادل چه تاثیری در مناطق محروم ایران هست؟ (یک جمله کوتاه و انگیزه بخش به فارسی)`;
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
    });
    // Fix: Access text as a property
    return response.text || "";
}
