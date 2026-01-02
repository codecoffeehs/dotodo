import api from "@/utils/api";
import { create } from "zustand";

interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  due: string;
}

interface TaskStore {
  isLoading: boolean;
  error: string | null;
  tasks: Task[];
  fetchTasks: () => Promise<Task[]>;
  createTask: (payload: { title: string; due: string }) => Promise<Task>;
  toggleTask: (taskId: string) => Promise<Task>;
  deleteTask: (taskId: string) => Promise<boolean>;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  isLoading: false,
  error: null,
  tasks: [],

  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.get("/task");

      set({ tasks: res.data });
      return res.data;
    } catch (err: any) {
      const message = err?.response?.data?.message || "Failed to fetch tasks";
      set({ error: message });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  createTask: async ({ title, due }) => {
    set({ error: null });
    try {
      const res = await api.post("/task/create", { title, due });
      console.log(res.data);
      set({ tasks: [...get().tasks, res.data] });
      return res.data;
    } catch (err: any) {
      const message = err?.response?.data?.message || "Failed to create task";
      set({ error: message });
      throw err;
    }
  },

  toggleTask: async (taskId: string) => {
    set({ error: null });
    try {
      const res = await api.patch(`/task/toggle/${taskId}`);
      set({
        tasks: get().tasks.map((task) =>
          task.id === taskId ? res.data : task,
        ),
      });
      return res.data;
    } catch (err: any) {
      const message = err?.response?.data?.message || "Failed to update task";
      set({ error: message });
      throw err;
    }
  },

  deleteTask: async (taskId: string) => {
    set({ error: null });
    try {
      await api.delete(`/task/${taskId}`);
      set({
        tasks: get().tasks.filter((task) => task.id !== taskId),
      });
      return true;
    } catch (err: any) {
      const message = err?.response?.data?.message || "Failed to delete task";
      set({ error: message });
      throw err;
    }
  },
}));
