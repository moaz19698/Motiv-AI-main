import { create } from "zustand";
import { persist } from "zustand/middleware";

export type NotificationType = "info" | "success" | "warning";

export interface AppNotification {
  id: string;
  type: NotificationType;
  titleKey: string;
  bodyKey: string;
  createdAt: string; // ISO
  readAt: string | null; // ISO or null
}

interface NotificationsState {
  notifications: AppNotification[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  seedIfEmpty: (seed: AppNotification[]) => void;
  clearAll: () => void;
}

const STORAGE_NAME = "motivai_notifications";

export const useNotificationsStore = create<NotificationsState>()(
  persist(
    (set, get) => ({
      notifications: [],
      markAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id && !n.readAt ? { ...n, readAt: new Date().toISOString() } : n
          ),
        }));
      },
      markAllAsRead: () => {
        const now = new Date().toISOString();
        set((state) => ({
          notifications: state.notifications.map((n) => (n.readAt ? n : { ...n, readAt: now })),
        }));
      },
      seedIfEmpty: (seed) => {
        const current = get().notifications;
        if (current.length > 0) return;
        set({ notifications: seed });
      },
      clearAll: () => set({ notifications: [] }),
    }),
    {
      name: STORAGE_NAME,
      version: 1,
      partialize: (state) => ({ notifications: state.notifications }),
    }
  )
);

export const createExampleNotifications = (): AppNotification[] => {
  const now = Date.now();
  const minutes = (m: number) => new Date(now - m * 60_000).toISOString();
  const hours = (h: number) => new Date(now - h * 3_600_000).toISOString();
  const days = (d: number) => new Date(now - d * 86_400_000).toISOString();

  return [
    {
      id: "n-1",
      type: "info",
      titleKey: "notifications.examples.welcome.title",
      bodyKey: "notifications.examples.welcome.body",
      createdAt: minutes(5),
      readAt: null,
    },
    {
      id: "n-2",
      type: "success",
      titleKey: "notifications.examples.streak.title",
      bodyKey: "notifications.examples.streak.body",
      createdAt: minutes(35),
      readAt: null,
    },
    {
      id: "n-3",
      type: "warning",
      titleKey: "notifications.examples.overdue.title",
      bodyKey: "notifications.examples.overdue.body",
      createdAt: hours(3),
      readAt: null,
    },
    {
      id: "n-4",
      type: "info",
      titleKey: "notifications.examples.calendar.title",
      bodyKey: "notifications.examples.calendar.body",
      createdAt: hours(8),
      readAt: null,
    },
    {
      id: "n-5",
      type: "success",
      titleKey: "notifications.examples.goalProgress.title",
      bodyKey: "notifications.examples.goalProgress.body",
      createdAt: hours(15),
      readAt: null,
    },
    {
      id: "n-6",
      type: "info",
      titleKey: "notifications.examples.tip.title",
      bodyKey: "notifications.examples.tip.body",
      createdAt: days(1),
      readAt: new Date(now - 86_400_000 + 2 * 60_000).toISOString(),
    },
    {
      id: "n-7",
      type: "warning",
      titleKey: "notifications.examples.mood.title",
      bodyKey: "notifications.examples.mood.body",
      createdAt: days(2),
      readAt: null,
    },
    {
      id: "n-8",
      type: "success",
      titleKey: "notifications.examples.habit.title",
      bodyKey: "notifications.examples.habit.body",
      createdAt: days(3),
      readAt: new Date(now - 3 * 86_400_000 + 10 * 60_000).toISOString(),
    },
    {
      id: "n-9",
      type: "info",
      titleKey: "notifications.examples.ai.title",
      bodyKey: "notifications.examples.ai.body",
      createdAt: days(4),
      readAt: null,
    },
    {
      id: "n-10",
      type: "warning",
      titleKey: "notifications.examples.focus.title",
      bodyKey: "notifications.examples.focus.body",
      createdAt: days(6),
      readAt: null,
    },
  ];
};
