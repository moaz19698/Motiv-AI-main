import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ChatRole = "user" | "bot";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string; // ISO
}

interface ChatbotState {
  messages: ChatMessage[];
  addMessage: (message: ChatMessage) => void;
  clear: () => void;
}

export const useChatbotStore = create<ChatbotState>()(
  persist(
    (set) => ({
      messages: [],
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message].slice(-20),
        })),
      clear: () => set({ messages: [] }),
    }),
    {
      name: "motivai_chatbot_messages",
      version: 1,
      partialize: (state) => ({ messages: state.messages.slice(-20) }),
    }
  )
);

export const createChatId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
