import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import * as goalService from "@/services/goalService";
import { STORAGE_KEYS } from "@/config";

export type Step = {
  id: number;
  title: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  time: string; // HH:MM
  estimatedTime: string; // "2 ساعة"
  completed: boolean;
};

export type Goal = {
  id: number;
  _id?: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  progress: number;
  steps: Step[];
  aiSuggestion?: string;
};

type GoalsContextValue = {
  goals: Goal[];
  isLoading: boolean;
  error: string | null;
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
  addGoal: (goal: Omit<Goal, "id" | "_id" | "progress">) => Promise<void>;
  updateGoalData: (id: number, data: Partial<Goal>) => Promise<void>;
  removeGoal: (id: number) => Promise<void>;
  fetchGoals: () => Promise<void>;
};

const GoalsContext = createContext<GoalsContextValue | null>(null);

const STORAGE_KEY = "motivai_goals";

const todayISO = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

export const calcGoalProgress = (steps: Step[]) => {
  if (!steps || steps.length === 0) return 0;
  const done = steps.filter((s) => s.completed).length;
  return Math.round((done / steps.length) * 100);
};

const seedGoals = (): Goal[] => [
  {
    id: 1,
    title: "إتقان الذكاء الاصطناعي",
    description: "تعلم أساسيات وتطبيقات الذكاء الاصطناعي في الأعمال",
    startDate: todayISO(),
    endDate: "2026-05-01",
    progress: 0,
    steps: [
      {
        id: 11,
        title: "دراسة الأساسيات",
        description: "مفاهيم ML/DL + أمثلة بسيطة",
        dueDate: todayISO(),
        time: "10:00",
        estimatedTime: "2 ساعة",
        completed: true,
      },
      {
        id: 12,
        title: "إنجاز مشروع عملي",
        description: "تطبيق صغير (تصنيف/تنبؤ) مع تقرير مختصر",
        dueDate: "2026-03-01",
        time: "12:00",
        estimatedTime: "3 ساعات",
        completed: false,
      },
      {
        id: 13,
        title: "الحصول على شهادة",
        description: "اختيار مسار + مذاكرة + امتحان",
        dueDate: "2026-04-01",
        time: "11:00",
        estimatedTime: "2 ساعة",
        completed: false,
      },
    ],
    aiSuggestion: "خصص ساعتين يوميًا صباحًا + راجع أسبوعيًا التقدم.",
  },
  {
    id: 2,
    title: "تطوير تطبيق جديد",
    description: "إنشاء تطبيق ويب لإدارة المشاريع باستخدام React",
    startDate: "2026-02-01",
    endDate: "2026-03-15",
    progress: 0,
    steps: [
      {
        id: 21,
        title: "تصميم واجهة المستخدم",
        description: "Wireframes + UI components",
        dueDate: "2026-02-10",
        time: "14:00",
        estimatedTime: "2 ساعة",
        completed: true,
      },
      {
        id: 22,
        title: "تطوير الواجهة الأمامية",
        description: "Pages + routing + state",
        dueDate: "2026-02-25",
        time: "16:00",
        estimatedTime: "4 ساعات",
        completed: false,
      },
      {
        id: 23,
        title: "الاختبار والنشر",
        description: "QA + deploy",
        dueDate: "2026-03-10",
        time: "13:00",
        estimatedTime: "2 ساعة",
        completed: false,
      },
    ],
    aiSuggestion: "قريب من الانتهاء — ركّز على الاختبارات أولًا.",
  },
];

export const GoalsProvider = ({ children }: { children: React.ReactNode }) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = () => !!localStorage.getItem(STORAGE_KEYS.TOKEN);

  // Fetch goals from API or localStorage
  const fetchGoals = useCallback(async () => {
    if (isAuthenticated()) {
      setIsLoading(true);
      setError(null);
      try {
        const apiGoals = await goalService.getGoals();
        const mappedGoals: Goal[] = apiGoals.map((g, index) => ({
          id: index + 1,
          _id: g._id,
          title: g.title || "",
          description: g.description || "",
          startDate: g.startDate || todayISO(),
          endDate: g.endDate || g.deadline || todayISO(),
          progress: g.progress || 0,
          steps: g.steps || [],
          aiSuggestion: g.aiSuggestion,
        }));
        setGoals(mappedGoals);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mappedGoals));
      } catch (err: any) {
        setError(err.message || "حدث خطأ في جلب الأهداف");
        // Fallback to localStorage
        loadFromLocalStorage();
      } finally {
        setIsLoading(false);
      }
    } else {
      loadFromLocalStorage();
    }
  }, []);

  const loadFromLocalStorage = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Goal[];
        if (Array.isArray(parsed)) {
          setGoals(parsed);
          return;
        }
      }
    } catch {
      // ignore
    }
    setGoals(seedGoals());
  };

  useEffect(() => {
    fetchGoals();
  }, [fetchGoals]);

  useEffect(() => {
    if (goals.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
      } catch {
        // ignore
      }
    }
  }, [goals]);

  const addGoal = async (goalData: Omit<Goal, "id" | "_id" | "progress">) => {
    const newGoal: Goal = {
      id: Date.now(),
      ...goalData,
      progress: 0,
      steps: goalData.steps || [],
    };

    // Optimistically add
    setGoals((prev) => [newGoal, ...prev]);

    if (isAuthenticated()) {
      try {
        const created = await goalService.createGoal({
          title: goalData.title,
          description: goalData.description,
          deadline: goalData.endDate,
        });
        // Update with server ID
        setGoals((prev) =>
          prev.map((g) => (g.id === newGoal.id ? { ...g, _id: created._id } : g))
        );
      } catch (err: any) {
        console.error("Failed to create goal on server:", err);
      }
    }
  };

  const updateGoalData = async (id: number, data: Partial<Goal>) => {
    const goal = goals.find((g) => g.id === id);

    // Optimistically update
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...data } : g)));

    if (isAuthenticated() && goal?._id) {
      try {
        await goalService.updateGoal(goal._id, {
          title: data.title,
          description: data.description,
          progress: data.progress,
          deadline: data.endDate,
        });
      } catch (err: any) {
        console.error("Failed to update goal on server:", err);
      }
    }
  };

  const removeGoal = async (id: number) => {
    const goal = goals.find((g) => g.id === id);

    // Optimistically remove
    setGoals((prev) => prev.filter((g) => g.id !== id));

    if (isAuthenticated() && goal?._id) {
      try {
        await goalService.deleteGoal(goal._id);
      } catch (err: any) {
        console.error("Failed to delete goal on server:", err);
      }
    }
  };

  const value = useMemo<GoalsContextValue>(
    () => ({ goals, isLoading, error, setGoals, addGoal, updateGoalData, removeGoal, fetchGoals }),
    [goals, isLoading, error, fetchGoals]
  );

  return <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>;
};

export const useGoals = () => {
  const ctx = useContext(GoalsContext);
  if (!ctx) throw new Error("useGoals must be used within GoalsProvider");
  return ctx;
};
