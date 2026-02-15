import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import * as taskService from "@/services/taskService";
import { STORAGE_KEYS } from "@/config";

export type Task = {
  id: number;
  _id?: string;
  title: string;
  description: string;
  dueDate: string;      // "YYYY-MM-DD"
  time: string;         // "HH:MM"
  estimatedTime: string; // "2 ساعة"
  completed: boolean;
  completionNote?: string;
  category?: string;
  priority?: string;
};

type TaskInput = Omit<Task, "id" | "_id">;

type TasksContextValue = {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  addTask: (data: TaskInput) => Promise<void>;
  updateTask: (id: number, patch: Partial<Omit<Task, "id">>) => Promise<void>;
  removeTask: (id: number) => Promise<void>;
  toggleComplete: (id: number) => Promise<void>;
  getTodayTasks: () => Task[];
  fetchTasks: () => Promise<void>;
};

const TasksContext = createContext<TasksContextValue | null>(null);

const STORAGE_KEY = "motivai_tasks";

// ✅ helper: format today => YYYY-MM-DD
const getTodayISODate = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

export const TasksProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = () => !!localStorage.getItem(STORAGE_KEYS.TOKEN);

  // Fetch tasks from API or localStorage
  const fetchTasks = useCallback(async () => {
    if (isAuthenticated()) {
      setIsLoading(true);
      setError(null);
      try {
        const apiTasks = await taskService.getTasks();
        const mappedTasks: Task[] = apiTasks.map((t, index) => ({
          id: index + 1,
          _id: t._id,
          title: t.title || "",
          description: t.description || "",
          dueDate: t.dueDate ? new Date(t.dueDate).toISOString().split("T")[0] : getTodayISODate(),
          time: t.time || "09:00",
          estimatedTime: t.estimatedTime || "1 ساعة",
          completed: t.completed || false,
          completionNote: t.completionNote,
          category: t.category,
          priority: t.priority,
        }));
        setTasks(mappedTasks);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mappedTasks));
      } catch (err: any) {
        setError(err.message || "حدث خطأ في جلب المهام");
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
        const parsed = JSON.parse(raw) as Task[];
        if (Array.isArray(parsed)) setTasks(parsed);
      } else {
        // seed demo tasks
        setTasks([
          {
            id: 1,
            title: "مراجعة مشروع العميل الجديد",
            description: "مراجعة وتحليل متطلبات المشروع الجديد وإعداد خطة العمل",
            dueDate: getTodayISODate(),
            time: "09:00",
            estimatedTime: "2 ساعة",
            completed: false,
          },
          {
            id: 2,
            title: "كتابة مقال عن الذكاء الاصطناعي",
            description: "كتابة مقال شامل عن تطبيقات الذكاء الاصطناعي في الأعمال",
            dueDate: getTodayISODate(),
            time: "11:30",
            estimatedTime: "3 ساعات",
            completed: false,
          },
          {
            id: 3,
            title: "تعلم React الجديد",
            description: "دراسة الميزات الجديدة في React 18 وتطبيق أمثلة عملية",
            dueDate: getTodayISODate(),
            time: "16:00",
            estimatedTime: "4 ساعات",
            completed: false,
          },
          {
            id: 4,
            title: "اجتماع فريق التطوير",
            description: "مناقشة خطة الإطلاق للمنتج الجديد",
            dueDate: getTodayISODate(),
            time: "14:00",
            estimatedTime: "1 ساعة",
            completed: false,
          },
        ]);
      }
    } catch {
      // ignore
    }
  };

  // ✅ load initial
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // ✅ persist to localStorage when tasks change
  useEffect(() => {
    if (tasks.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch {
        // ignore
      }
    }
  }, [tasks]);

  const addTask = async (data: TaskInput) => {
    const newTask: Task = {
      id: Date.now(),
      ...data,
    };

    // Optimistically add to state
    setTasks((prev) => [newTask, ...prev]);

    if (isAuthenticated()) {
      try {
        const created = await taskService.createTask({
          title: data.title,
          description: data.description,
          dueDate: data.dueDate,
          time: data.time,
          estimatedTime: data.estimatedTime,
          completed: data.completed,
          category: data.category || "عامة",
        });
        // Update with server ID
        setTasks((prev) =>
          prev.map((t) =>
            t.id === newTask.id ? { ...t, _id: created._id } : t
          )
        );
      } catch (err: any) {
        console.error("Failed to create task on server:", err);
      }
    }
  };

  const updateTask = async (id: number, patch: Partial<Omit<Task, "id">>) => {
    const task = tasks.find((t) => t.id === id);
    
    // Optimistically update
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));

    if (isAuthenticated() && task?._id) {
      try {
        await taskService.updateTask(task._id, patch);
      } catch (err: any) {
        console.error("Failed to update task on server:", err);
      }
    }
  };

  const removeTask = async (id: number) => {
    const task = tasks.find((t) => t.id === id);
    
    // Optimistically remove
    setTasks((prev) => prev.filter((t) => t.id !== id));

    if (isAuthenticated() && task?._id) {
      try {
        await taskService.deleteTask(task._id);
      } catch (err: any) {
        console.error("Failed to delete task on server:", err);
      }
    }
  };

  const toggleComplete = async (id: number) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const newCompleted = !task.completed;
    
    // Optimistically toggle
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: newCompleted } : t)));

    if (isAuthenticated() && task._id) {
      try {
        await taskService.updateTask(task._id, { completed: newCompleted });
      } catch (err: any) {
        console.error("Failed to toggle task on server:", err);
      }
    }
  };

  const getTodayTasks = () => {
    const today = getTodayISODate();
    return [...tasks]
      .filter((t) => t.dueDate === today)
      .sort((a, b) => (a.time || "").localeCompare(b.time || ""));
  };

  const value = useMemo<TasksContextValue>(
    () => ({
      tasks,
      isLoading,
      error,
      addTask,
      updateTask,
      removeTask,
      toggleComplete,
      getTodayTasks,
      fetchTasks,
    }),
    [tasks, isLoading, error, fetchTasks]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
};

export const useTasks = () => {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used within TasksProvider");
  return ctx;
};
