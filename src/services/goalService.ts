import axios from "axios";
import { API_URL, STORAGE_KEYS } from "@/config";
import { tFromStorage } from "@/i18n/serviceTranslator";

export type StepData = {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  time: string;
  estimatedTime: string;
  completed: boolean;
};

export type GoalData = {
  _id?: string;
  title: string;
  description?: string;
  progress?: number;
  startDate?: string;
  endDate?: string;
  deadline?: string;
  steps?: StepData[];
  aiSuggestion?: string;
};

// Create axios instance with auth header
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Get all goals
export const getGoals = async (): Promise<GoalData[]> => {
  try {
    const response = await api.get("/goals");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.goals.fetch"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

// Get single goal
export const getGoalById = async (id: string): Promise<GoalData> => {
  try {
    const response = await api.get(`/goals/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.goals.notFound"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

// Create new goal
export const createGoal = async (goalData: GoalData): Promise<GoalData> => {
  try {
    const response = await api.post("/goals", {
      ...goalData,
      deadline: goalData.endDate || goalData.deadline,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.goals.create"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

// Update goal
export const updateGoal = async (
  id: string,
  goalData: Partial<GoalData>
): Promise<GoalData> => {
  try {
    const response = await api.put(`/goals/${id}`, goalData);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.goals.update"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

// Delete goal
export const deleteGoal = async (id: string): Promise<void> => {
  try {
    await api.delete(`/goals/${id}`);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.goals.delete"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

export default {
  getGoals,
  getGoalById,
  createGoal,
  updateGoal,
  deleteGoal,
};
