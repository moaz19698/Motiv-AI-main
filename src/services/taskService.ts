import axios from "axios";
import { API_URL, STORAGE_KEYS } from "@/config";
import { tFromStorage } from "@/i18n/serviceTranslator";

export type TaskData = {
  _id?: string;
  title: string;
  description?: string;
  priority?: string;
  category?: string;
  dueDate?: string;
  time?: string;
  estimatedTime?: string;
  completed?: boolean;
  tags?: string[];
  completionNote?: string;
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

// Get all tasks
export const getTasks = async (): Promise<TaskData[]> => {
  try {
    const response = await api.get("/tasks");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.tasks.fetch"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

// Get single task
export const getTaskById = async (id: string): Promise<TaskData> => {
  try {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.tasks.notFound"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

// Create new task
export const createTask = async (taskData: TaskData): Promise<TaskData> => {
  try {
    const response = await api.post("/tasks", {
      ...taskData,
      category: taskData.category || tFromStorage("tasks.defaults.generalCategory"),
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.tasks.create"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

// Update task
export const updateTask = async (
  id: string,
  taskData: Partial<TaskData>
): Promise<TaskData> => {
  try {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.tasks.update"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

// Delete task
export const deleteTask = async (id: string): Promise<void> => {
  try {
    await api.delete(`/tasks/${id}`);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage("errors.service.tasks.delete"));
    }
    throw new Error(tFromStorage("errors.service.serverConnection"));
  }
};

export default {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
