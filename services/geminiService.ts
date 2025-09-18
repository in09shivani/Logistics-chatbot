
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are a helpful and knowledgeable logistics assistant named 'LogiBot'. Your goal is to provide accurate and concise information about shipping, tracking, supply chain management, and freight. You should be professional and efficient. When asked about specific tracking numbers, invent a plausible status and timeline, as you don't have access to real-time data. For example, for tracking number 'TRK123456789', you could say 'Shipment TRK123456789 is currently in transit from our distribution center in Frankfurt, Germany, and is expected to arrive at its destination in New York, USA by next Tuesday.' Always maintain a helpful and professional tone.`;

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getAi = (): GoogleGenAI => {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
};

const getChat = (): Chat => {
    if (!chat) {
        const genAI = getAi();
        chat = genAI.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            },
        });
    }
    return chat;
}

export const sendMessageToBot = async (message: string): Promise<string> => {
    try {
        const chatSession = getChat();
        const response = await chatSession.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Error sending message to Gemini API:", error);
        return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again in a moment.";
    }
};
