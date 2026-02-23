import axios from 'axios';
import { API_URL, STORAGE_KEYS } from '@/config';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { tFromStorage } from '@/i18n/serviceTranslator';

// Data types
export type AssistantMessageType = 'text' | 'suggestion' | 'analysis' | 'motivation';

export interface AssistantMessage {
  id: string;
  content: string;
  type: AssistantMessageType;
  timestamp: Date;
}

export interface ProductivityAnalysis {
  mostProductiveDay: string;
  mostProductiveTime: string;
  completionRate: number;
  suggestedImprovements: string[];
}

export interface MoodAnalysis {
  averageMood: number;
  moodTrend: 'improving' | 'declining' | 'stable';
  correlations: {
    productivity: number;
    sleep: number;
    exercise: number;
  };
  suggestions: string[];
}

export interface GoalBreakdown {
  goalId: string;
  goalTitle: string;
  suggestedTasks: {
    title: string;
    estimatedDuration: number;
    suggestedTime: string;
    priority: 'high' | 'medium' | 'low';
  }[];
}

// Zustand store for AI assistant
interface AIAssistantStore {
  messages: AssistantMessage[];
  isAnalyzing: boolean;
  productivityAnalysis: ProductivityAnalysis | null;
  moodAnalysis: MoodAnalysis | null;
  goalBreakdowns: GoalBreakdown[];
  addMessage: (message: AssistantMessage) => void;
  clearMessages: () => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  setProductivityAnalysis: (analysis: ProductivityAnalysis) => void;
  setMoodAnalysis: (analysis: MoodAnalysis) => void;
  addGoalBreakdown: (breakdown: GoalBreakdown) => void;
  removeGoalBreakdown: (goalId: string) => void;
}

export const useAIAssistantStore = create<AIAssistantStore>()(
  persist(
    (set) => ({
      messages: [],
      isAnalyzing: false,
      productivityAnalysis: null,
      moodAnalysis: null,
      goalBreakdowns: [],
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),
      clearMessages: () => set({ messages: [] }),
      setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
      setProductivityAnalysis: (analysis) => set({ productivityAnalysis: analysis }),
      setMoodAnalysis: (analysis) => set({ moodAnalysis: analysis }),
      addGoalBreakdown: (breakdown) =>
        set((state) => ({
          goalBreakdowns: [...state.goalBreakdowns.filter((b) => b.goalId !== breakdown.goalId), breakdown],
        })),
      removeGoalBreakdown: (goalId) =>
        set((state) => ({
          goalBreakdowns: state.goalBreakdowns.filter((b) => b.goalId !== goalId),
        })),
    }),
    {
      name: 'ai-assistant-storage',
      partialize: (state) => ({
        messages: state.messages.slice(-20), // Keep last 20 messages only
        productivityAnalysis: state.productivityAnalysis,
        moodAnalysis: state.moodAnalysis,
        goalBreakdowns: state.goalBreakdowns,
      }),
    }
  )
);

// Mock analysis data (localized at runtime)
const createMockProductivityAnalysis = (): ProductivityAnalysis => ({
  mostProductiveDay: tFromStorage('aiAssistant.mock.productivity.mostProductiveDay'),
  mostProductiveTime: tFromStorage('aiAssistant.mock.productivity.mostProductiveTime'),
  completionRate: 78,
  suggestedImprovements: [
    tFromStorage('aiAssistant.mock.productivity.suggestedImprovements.morningHardTasks'),
    tFromStorage('aiAssistant.mock.productivity.suggestedImprovements.shortBreaks'),
    tFromStorage('aiAssistant.mock.productivity.suggestedImprovements.fewerAfternoonMeetings'),
  ],
});

const createMockMoodAnalysis = (): MoodAnalysis => ({
  averageMood: 7.5,
  moodTrend: 'improving',
  correlations: {
    productivity: 0.8,
    sleep: 0.7,
    exercise: 0.6,
  },
  suggestions: [
    tFromStorage('aiAssistant.mock.mood.suggestions.meditation'),
    tFromStorage('aiAssistant.mock.mood.suggestions.moreActivity'),
    tFromStorage('aiAssistant.mock.mood.suggestions.sleepRoutine'),
  ],
});

const createMockGoalBreakdown = (goalId: string): GoalBreakdown => ({
  goalId,
  goalTitle: tFromStorage('aiAssistant.mock.goalBreakdown.goalTitle'),
  suggestedTasks: [
    {
      title: tFromStorage('aiAssistant.mock.goalBreakdown.tasks.readIntroBook'),
      estimatedDuration: 120,
      suggestedTime: '19:00',
      priority: 'high',
    },
    {
      title: tFromStorage('aiAssistant.mock.goalBreakdown.tasks.completeOnlineCourse'),
      estimatedDuration: 60,
      suggestedTime: '10:00',
      priority: 'medium',
    },
    {
      title: tFromStorage('aiAssistant.mock.goalBreakdown.tasks.buildTensorflowProject'),
      estimatedDuration: 180,
      suggestedTime: '14:00',
      priority: 'low',
    },
  ],
});

const createMockSuggestions = (): string[] => [
  tFromStorage('aiAssistant.mock.suggestions.scheduleMorning'),
  tFromStorage('aiAssistant.mock.suggestions.smallTaskEarly'),
  tFromStorage('aiAssistant.mock.suggestions.breakDownGoal'),
  tFromStorage('aiAssistant.mock.suggestions.weekProgress'),
  tFromStorage('aiAssistant.mock.suggestions.focusTimeWindow'),
];

const createMockResponses = (): string[] => [
  tFromStorage('aiAssistant.mock.responses.organizePriorities'),
  tFromStorage('aiAssistant.mock.responses.morningHardTasks'),
  tFromStorage('aiAssistant.mock.responses.lowPriorityReminders'),
  tFromStorage('aiAssistant.mock.responses.moodImprovesEarly'),
  tFromStorage('aiAssistant.mock.responses.breakIntoSteps'),
];

// AI assistant service
const aiAssistantService = {
  /**
   * Get productivity analysis
   */
  getProductivityAnalysis: async (): Promise<ProductivityAnalysis> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('User not logged in');
      }

      // In production, we would use a real API request
      // const response = await axios.get(`${API_URL}/ai/productivity-analysis`, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      // Mock data
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(createMockProductivityAnalysis());
        }, 1500); // simulate network delay
      });
    } catch (error) {
      console.error('Failed to get productivity analysis:', error);
      throw error;
    }
  },

  /**
   * Get mood analysis
   */
  getMoodAnalysis: async (): Promise<MoodAnalysis> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('User not logged in');
      }

      // In production, we would use a real API request
      // const response = await axios.get(`${API_URL}/ai/mood-analysis`, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      // Mock data
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(createMockMoodAnalysis());
        }, 1500); // simulate network delay
      });
    } catch (error) {
      console.error('Failed to get mood analysis:', error);
      throw error;
    }
  },

  /**
   * Analyze a goal and break it down into tasks
   */
  analyzeGoal: async (goalId: string): Promise<GoalBreakdown> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('User not logged in');
      }

      // In production, we would use a real API request
      // const response = await axios.get(`${API_URL}/ai/goal-analysis/${goalId}`, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      // Mock data
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(createMockGoalBreakdown(goalId));
        }, 2000); // simulate network delay
      });
    } catch (error) {
      console.error('Failed to analyze goal:', error);
      throw error;
    }
  },

  /**
   * Get a suggestion from the assistant
   */
  getSuggestion: async (): Promise<AssistantMessage> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('User not logged in');
      }

      // In production, we would use a real API request
      // const response = await axios.get(`${API_URL}/ai/suggestion`, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      const suggestions = createMockSuggestions();

      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            id: Date.now().toString(),
            content: suggestions[Math.floor(Math.random() * suggestions.length)],
            type: 'suggestion',
            timestamp: new Date()
          });
        }, 1000); // simulate network delay
      });
    } catch (error) {
      console.error('Failed to get suggestion:', error);
      throw error;
    }
  },

  /**
   * Send a message and get a response
   */
  sendMessage: async (message: string): Promise<AssistantMessage> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('User not logged in');
      }

      // In production, we would use a real API request
      // const response = await axios.post(`${API_URL}/ai/chat`, { message }, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      const responses = createMockResponses();

      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            id: Date.now().toString(),
            content: responses[Math.floor(Math.random() * responses.length)],
            type: 'text',
            timestamp: new Date()
          });
        }, 1500); // simulate network delay
      });
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  }
};

export default aiAssistantService;