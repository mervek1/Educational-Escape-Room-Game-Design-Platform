
import { GoogleGenAI, Type } from "@google/genai";
import { EscapeRoomGame } from "../types";

// The API key is used directly from process.env as per guidelines
export const generateEscapeRoom = async (userInput: string): Promise<EscapeRoomGame> => {
  // Always initialize GoogleGenAI with a named parameter object
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Sen K-12 düzeyinde öğretmenler için "Eğitsel Dijital Kaçış Odası Oyunu" tasarlayan bir yapay zekâ asistansın.
  Verilen girdiye göre, hikâye temelli, aşamalı, öğrenme kazanımlarıyla uyumlu bir JSON oyun dosyası üret.
  
  HEDEF (KEŞFET & ÇÖZ DENEYİMİ):
  - Her sahnede öğrencinin tıklayıp inceleyebileceği en az 3-6 adet "interactive_objects" bulunmalıdır.
  - Nesnelerden bazıları "hotspot" (x: 0.0-1.0, y: 0.0-1.0, w, h) içermelidir (yüzdelik koordinat).
  - Her sahne için zengin bir "narrative_text" (hikaye anlatımı) yaz.
  - Sahneler "layout": "map_or_room_view" olarak kurgulanmalı.
  - Bulmacalar (puzzles) "short_text" tipinde, "mechanic" (şifre çözme, kod kırma vb.) belirtilerek kurgulanmalı.
  - Tema: ${userInput.includes('Theme:') ? '' : 'Rivendell (fantastik, gizemli, ışık/astral öğeler)'}.
  
  KRİTİK KURALLAR:
  1. Süre ↔ sahne sayısı uyumlu olsun (30dk = 5-6 sahne).
  2. Her puzzle'da story_anchor ve learning_anchor dolu olsun.
  3. Dil mutlaka Türkçe olsun.
  4. SADECE JSON döndür.

  Girdi: ${userInput}`;

  // Using gemini-3-flash-preview for complex tasks
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          mode_detected: { type: Type.STRING },
          target_grade: { type: Type.STRING },
          subject_format: { type: Type.STRING },
          subjects: { type: Type.ARRAY, items: { type: Type.STRING } },
          topics: { type: Type.ARRAY, items: { type: Type.STRING } },
          learning_objectives: { type: Type.ARRAY, items: { type: Type.STRING } },
          duration_minutes: { type: Type.NUMBER },
          player_format: { type: Type.STRING },
          difficulty: { type: Type.STRING },
          story: {
            type: Type.OBJECT,
            properties: {
              setting: { type: Type.STRING },
              premise: { type: Type.STRING },
              tone: { type: Type.STRING },
              characters: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    role: { type: Type.STRING },
                    motivation: { type: Type.STRING }
                  },
                  required: ["name", "role", "motivation"]
                }
              }
            },
            required: ["setting", "premise", "tone", "characters"]
          },
          game_flow: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                scene_id: { type: Type.STRING },
                scene_title: { type: Type.STRING },
                narrative_text: { type: Type.STRING },
                goal: { type: Type.STRING },
                ui: {
                  type: Type.OBJECT,
                  properties: {
                    layout: { type: Type.STRING },
                    background_asset_ref: { type: Type.STRING }
                  }
                },
                interactive_objects: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      name: { type: Type.STRING },
                      description: { type: Type.STRING },
                      hotspot: {
                        type: Type.OBJECT,
                        properties: {
                          x: { type: Type.NUMBER },
                          y: { type: Type.NUMBER },
                          w: { type: Type.NUMBER },
                          h: { type: Type.NUMBER }
                        }
                      },
                      on_click: {
                        type: Type.OBJECT,
                        properties: {
                          type: { type: Type.STRING },
                          payload_ref: { type: Type.STRING }
                        }
                      }
                    }
                  }
                },
                puzzles: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      puzzle_id: { type: Type.STRING },
                      type: { type: Type.STRING },
                      mechanic: { type: Type.STRING },
                      prompt_to_student: { type: Type.STRING },
                      data: {
                        type: Type.OBJECT,
                        properties: {
                          question: { type: Type.STRING },
                          answer_format_hint: { type: Type.STRING }
                        }
                      },
                      correct_answer: { type: Type.STRING },
                      validation_rule: { type: Type.STRING },
                      feedback: {
                        type: Type.OBJECT,
                        properties: {
                          on_correct: { type: Type.STRING },
                          on_incorrect: { type: Type.STRING }
                        }
                      },
                      unlock: {
                        type: Type.OBJECT,
                        properties: {
                          unlocks_scene_id: { type: Type.STRING },
                          unlock_code_generated: { type: Type.STRING }
                        }
                      },
                      hint_system: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            level: { type: Type.NUMBER },
                            hint: { type: Type.STRING }
                          }
                        }
                      }
                    }
                  }
                },
                teacher_notes: {
                  type: Type.OBJECT,
                  properties: {
                    common_misconceptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                    differentiation: {
                      type: Type.OBJECT,
                      properties: {
                        support: { type: Type.STRING },
                        extension: { type: Type.STRING }
                      }
                    }
                  }
                }
              }
            }
          },
          finale: {
            type: Type.OBJECT,
            properties: {
              final_challenge: { type: Type.STRING },
              final_code: { type: Type.STRING },
              closure_text: { type: Type.STRING }
            }
          }
        },
        required: ["title", "target_grade", "story", "game_flow", "finale"]
      }
    }
  });

  try {
    const jsonStr = response.text?.trim() || "{}";
    return JSON.parse(jsonStr) as EscapeRoomGame;
  } catch (error) {
    console.error("JSON Parsing error:", error);
    throw new Error("Geçersiz oyun verisi oluşturuldu.");
  }
};
