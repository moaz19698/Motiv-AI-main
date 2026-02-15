import axios from 'axios';
import { API_URL, STORAGE_KEYS } from '@/config';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// أنواع البيانات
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

// مخزن Zustand للمساعد الذكي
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

export const useAIAssistantStore = create<AIAssistantStore>(
  persist(
    (set) => ({
      messages: [],
      isAnalyzing: false,
      productivityAnalysis: null,
      moodAnalysis: null,
      goalBreakdowns: [],
      addMessage: (message) => set((state) => ({
        messages: [...state.messages, message]
      })),
      clearMessages: () => set({ messages: [] }),
      setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
      setProductivityAnalysis: (analysis) => set({ productivityAnalysis: analysis }),
      setMoodAnalysis: (analysis) => set({ moodAnalysis: analysis }),
      addGoalBreakdown: (breakdown) => set((state) => ({
        goalBreakdowns: [...state.goalBreakdowns.filter(b => b.goalId !== breakdown.goalId), breakdown]
      })),
      removeGoalBreakdown: (goalId) => set((state) => ({
        goalBreakdowns: state.goalBreakdowns.filter(b => b.goalId !== goalId)
      }))
    }),
    {
      name: 'ai-assistant-storage',
      partialize: (state) => ({
        messages: state.messages.slice(-20), // حفظ آخر 20 رسالة فقط
        productivityAnalysis: state.productivityAnalysis,
        moodAnalysis: state.moodAnalysis,
        goalBreakdowns: state.goalBreakdowns
      })
    }
  )
);

// بيانات تجريبية للتحليلات
const mockProductivityAnalysis: ProductivityAnalysis = {
  mostProductiveDay: 'الثلاثاء',
  mostProductiveTime: '10:00 - 12:00',
  completionRate: 78,
  suggestedImprovements: [
    'جدولة المهام الصعبة في فترة الصباح',
    'أخذ استراحات قصيرة كل 45 دقيقة',
    'تقليل الاجتماعات في فترة ما بعد الظهر'
  ]
};

const mockMoodAnalysis: MoodAnalysis = {
  averageMood: 7.5,
  moodTrend: 'improving',
  correlations: {
    productivity: 0.8,
    sleep: 0.7,
    exercise: 0.6
  },
  suggestions: [
    'ممارسة التأمل لمدة 10 دقائق يومياً',
    'زيادة النشاط البدني',
    'الحفاظ على روتين نوم منتظم'
  ]
};

const mockGoalBreakdown: GoalBreakdown = {
  goalId: '1',
  goalTitle: 'إتقان الذكاء الاصطناعي',
  suggestedTasks: [
    {
      title: 'قراءة كتاب مقدمة في الذكاء الاصطناعي',
      estimatedDuration: 120,
      suggestedTime: '19:00',
      priority: 'high'
    },
    {
      title: 'إكمال دورة تعليمية عبر الإنترنت',
      estimatedDuration: 60,
      suggestedTime: '10:00',
      priority: 'medium'
    },
    {
      title: 'تطبيق مشروع صغير باستخدام TensorFlow',
      estimatedDuration: 180,
      suggestedTime: '14:00',
      priority: 'low'
    }
  ]
};

// خدمة المساعد الذكي
const aiAssistantService = {
  /**
   * الحصول على تحليل الإنتاجية
   */
  getProductivityAnalysis: async (): Promise<ProductivityAnalysis> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('المستخدم غير مسجل الدخول');
      }

      // في بيئة الإنتاج، سنستخدم طلب API حقيقي
      // const response = await axios.get(`${API_URL}/ai/productivity-analysis`, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      // للاختبار، نستخدم بيانات تجريبية
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(mockProductivityAnalysis);
        }, 1500); // تأخير لمحاكاة طلب الشبكة
      });
    } catch (error) {
      console.error('فشل في الحصول على تحليل الإنتاجية:', error);
      throw error;
    }
  },

  /**
   * الحصول على تحليل المزاج
   */
  getMoodAnalysis: async (): Promise<MoodAnalysis> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('المستخدم غير مسجل الدخول');
      }

      // في بيئة الإنتاج، سنستخدم طلب API حقيقي
      // const response = await axios.get(`${API_URL}/ai/mood-analysis`, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      // للاختبار، نستخدم بيانات تجريبية
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(mockMoodAnalysis);
        }, 1500); // تأخير لمحاكاة طلب الشبكة
      });
    } catch (error) {
      console.error('فشل في الحصول على تحليل المزاج:', error);
      throw error;
    }
  },

  /**
   * تحليل هدف وتقسيمه إلى مهام
   */
  analyzeGoal: async (goalId: string): Promise<GoalBreakdown> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('المستخدم غير مسجل الدخول');
      }

      // في بيئة الإنتاج، سنستخدم طلب API حقيقي
      // const response = await axios.get(`${API_URL}/ai/goal-analysis/${goalId}`, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      // للاختبار، نستخدم بيانات تجريبية
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            ...mockGoalBreakdown,
            goalId
          });
        }, 2000); // تأخير لمحاكاة طلب الشبكة
      });
    } catch (error) {
      console.error('فشل في تحليل الهدف:', error);
      throw error;
    }
  },

  /**
   * الحصول على اقتراح من المساعد الذكي
   */
  getSuggestion: async (): Promise<AssistantMessage> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('المستخدم غير مسجل الدخول');
      }

      // في بيئة الإنتاج، سنستخدم طلب API حقيقي
      // const response = await axios.get(`${API_URL}/ai/suggestion`, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      // للاختبار، نستخدم بيانات تجريبية
      const suggestions = [
        'لاحظت أنك تكمل معظم مهامك في الصباح. هل تريد أن أقترح جدولًا يستفيد من هذا النمط؟',
        'يبدو أن مزاجك يتحسن عندما تكمل المهام في وقت مبكر. حاول البدء بمهمة صغيرة كل يوم!',
        'هل تعلم أن تقسيم هدفك الكبير إلى مهام أصغر يمكن أن يزيد من فرص إكماله بنسبة 70٪؟',
        'لقد أكملت 80٪ من مهامك هذا الأسبوع! استمر في العمل الجيد!',
        'أفضل وقت للتركيز على المهام الصعبة هو بين الساعة 9 و 11 صباحًا وفقًا لأنماطك.'
      ];

      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            id: Date.now().toString(),
            content: suggestions[Math.floor(Math.random() * suggestions.length)],
            type: 'suggestion',
            timestamp: new Date()
          });
        }, 1000); // تأخير لمحاكاة طلب الشبكة
      });
    } catch (error) {
      console.error('فشل في الحصول على اقتراح:', error);
      throw error;
    }
  },

  /**
   * إرسال رسالة إلى المساعد الذكي والحصول على رد
   */
  sendMessage: async (message: string): Promise<AssistantMessage> => {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (!token) {
        throw new Error('المستخدم غير مسجل الدخول');
      }

      // في بيئة الإنتاج، سنستخدم طلب API حقيقي
      // const response = await axios.post(`${API_URL}/ai/chat`, { message }, {
      //   headers: { Authorization: `Bearer ${token}` }
      // });
      // return response.data;

      // للاختبار، نستخدم بيانات تجريبية
      const responses = [
        'يمكنني مساعدتك في تنظيم مهامك بشكل أفضل. ما هي أولوياتك الحالية؟',
        'بناءً على أنماطك السابقة، أقترح العمل على المهام الصعبة في الصباح عندما يكون تركيزك في أعلى مستوياته.',
        'لاحظت أنك تميل إلى تأجيل المهام ذات الأولوية المنخفضة. هل تريد مني تذكيرك بها؟',
        'تحليل بياناتك يظهر أن مزاجك يتحسن عندما تكمل المهام في وقت مبكر من اليوم. هل ترغب في تجربة جدول جديد؟',
        'أرى أنك تعمل على هدف طويل المدى. دعني أساعدك في تقسيمه إلى خطوات أصغر يمكن تحقيقها.'
      ];

      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            id: Date.now().toString(),
            content: responses[Math.floor(Math.random() * responses.length)],
            type: 'text',
            timestamp: new Date()
          });
        }, 1500); // تأخير لمحاكاة طلب الشبكة
      });
    } catch (error) {
      console.error('فشل في إرسال الرسالة:', error);
      throw error;
    }
  }
};

export default aiAssistantService;