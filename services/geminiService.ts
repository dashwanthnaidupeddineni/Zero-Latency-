import { GoogleGenAI, Type, Chat } from "@google/genai";
import { LessonPlan, SyllabusModule, TopicContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

export const generateLessonPlan = async (
  topic: string,
  grade: string,
  duration: string,
  additionalContext: string
): Promise<LessonPlan> => {
  
  const prompt = `Create a detailed educational lesson plan for the topic: "${topic}".
  Target Audience Grade Level: ${grade}.
  Class Duration: ${duration}.
  Additional Context/Requirements: ${additionalContext}.
  
  Ensure the plan is realistic, engaging, and standards-aligned.`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            gradeLevel: { type: Type.STRING },
            duration: { type: Type.STRING },
            objectives: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of learning objectives"
            },
            materials: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of materials needed"
            },
            activities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              }
            },
            assessment: { type: Type.STRING, description: "How students will be assessed" }
          },
          required: ["topic", "gradeLevel", "duration", "objectives", "activities", "assessment"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as LessonPlan;
  } catch (error) {
    console.error("Error generating lesson plan:", error);
    throw error;
  }
};

export const generateCourseSyllabus = async (courseTitle: string): Promise<SyllabusModule[]> => {
  const prompt = `Generate a comprehensive, beginner-friendly syllabus for the course: "${courseTitle}".
  Break the course down into 5-8 logical modules. 
  For each module, provide a list of specific sub-topics that cover the concepts from scratch.`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Module Title (e.g., Introduction to Variables)" },
              description: { type: Type.STRING, description: "Brief overview of what this module covers" },
              topics: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "List of specific sub-topics in this module"
              }
            },
            required: ["title", "description", "topics"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error generating syllabus:", error);
    return [];
  }
};

export const generateTopicContent = async (courseTitle: string, topic: string): Promise<TopicContent> => {
  const prompt = `Act as an expert tutor. Explain the topic "${topic}" for the course "${courseTitle}".
  
  Provide:
  1. A clear, beginner-friendly conceptual explanation. Use Markdown. You are encouraged to include short code snippets (wrapped in triple backticks, e.g. \`\`\`python ... \`\`\`) directly within the explanation to illustrate specific points.
  2. Key takeaways (bullet points).
  3. A main, runnable code example (if applicable to the subject) with comments. This should be a complete block that demonstrates the concept.
  4. A YouTube search query string to find a good tutorial video for this specific topic.`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            explanation: { type: Type.STRING, description: "Detailed explanation in Markdown format" },
            keyTakeaways: { type: Type.ARRAY, items: { type: Type.STRING } },
            codeExample: { type: Type.STRING, description: "Code snippet if applicable, else null" },
            language: { type: Type.STRING, description: "Programming language of the code snippet (e.g., python, javascript)" },
            videoSearchTerm: { type: Type.STRING, description: "Search query for finding a video tutorial" }
          },
          required: ["title", "explanation", "keyTakeaways", "videoSearchTerm"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error generating topic content:", error);
    throw error;
  }
};

export const createTutorChatSession = (courseTitle: string, currentTopic: string): Chat => {
  return ai.chats.create({
    model: MODEL_NAME,
    config: {
      systemInstruction: `You are an expert, patient, and multilingual AI Tutor for the course "${courseTitle}".
      The student is currently studying the topic: "${currentTopic}".
      
      Your goal is to clarify doubts, explain concepts simply, and help them understand.
      - If the user asks in a different language (e.g., Spanish, Hindi, French), REPLY IN THAT LANGUAGE.
      - Be concise but thorough.
      - Use code examples where helpful. ALWAYS format code examples using Markdown code blocks (e.g., \`\`\`python ... \`\`\`).
      - Adopt a supportive teaching persona.`,
    }
  });
};

export const runCodeSimulation = async (code: string, language: string): Promise<string> => {
  const prompt = `Act as a universal code execution engine.
  Language: ${language}
  Code:
  \`\`\`
  ${code}
  \`\`\`

  Task: Simulate the execution of this code and provide the output that would appear in the console/terminal.
  - If the code is correct, show the output.
  - If there are logical or syntax errors, show the error message that a compiler/interpreter would produce.
  - Do NOT provide explanations or fix the code, ONLY provide the output/error.
  - If the code requires user input, assume reasonable default inputs or state that input is not supported in this simulation.`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "> No output returned.";
  } catch (e) {
    return "Error: Failed to execute code simulation.";
  }
};
