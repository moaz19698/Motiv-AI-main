import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import ChatbotSheet from "./components/ChatbotSheet";

import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Calendar from "./pages/Calendar";
import Habits from "./pages/Habits";
import Mood from "./pages/Mood";
import Goals from "./pages/Goals";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TestPage from "./pages/TestPage";

import { AuthProvider } from "@/context/auth-context";
import { TasksProvider } from "@/context/tasks-context";
import { GoalsProvider } from "@/context/goals-context";
import { LanguageProvider } from "@/i18n";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider defaultLanguage="ar">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <TasksProvider>
            <GoalsProvider>
              <ChatbotSheet />
              <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
                <Route path="/tasks" element={<Layout><Tasks /></Layout>} />
                <Route path="/calendar" element={<Layout><Calendar /></Layout>} />
                <Route path="/habits" element={<Layout><Habits /></Layout>} />
                <Route path="/mood" element={<Layout><Mood /></Layout>} />
                <Route path="/goals" element={<Layout><Goals /></Layout>} />
                <Route path="/settings" element={<Layout><Settings /></Layout>} />
                <Route path="/test" element={<Layout><TestPage /></Layout>} />

                <Route path="*" element={<Layout><NotFound /></Layout>} />
            </Routes>
          </BrowserRouter>
        </GoalsProvider>
      </TasksProvider>
    </AuthProvider>
  </TooltipProvider>
  </LanguageProvider>
</QueryClientProvider>
);

export default App;
