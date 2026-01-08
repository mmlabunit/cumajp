
import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, QuizItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchQuizItems(difficulty: Difficulty, count: number = 10): Promise<QuizItem[]> {
  const prompt = `Generate ${count} Japanese vocabulary quiz items for difficulty level: ${difficulty}. 
  For level '하', use basic Katakana or common Hiragana words.
  For level '중', use N3-N4 level Kanji words with Hiragana readings.
  For level '상', use N1-N2 level Kanji words with Hiragana readings.
  Each item must have a Japanese word (Kanji/Katakana), its Hiragana reading (if Kanji), a Korean meaning, and 4 multiple-choice options in Korean (one of which is the correct meaning).
  Ensure a mix of word types (nouns, verbs, adjectives).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              word: { type: Type.STRING },
              reading: { type: Type.STRING, description: "Hiragana reading if the word is Kanji, otherwise empty" },
              meaning: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "4 options in Korean"
              }
            },
            required: ["word", "meaning", "options"]
          }
        }
      }
    });

    const items = JSON.parse(response.text) as any[];
    return items.map((item, index) => ({
      ...item,
      id: `gen-${difficulty}-${Date.now()}-${index}`,
      difficulty,
      reading: item.reading || ""
    }));
  } catch (error) {
    console.error("Error fetching quiz items:", error);
    return [];
  }
}
