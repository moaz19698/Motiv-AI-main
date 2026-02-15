import { CheckCircle, TrendingUp, Target, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useToast } from "@/hooks/use-toast";

import { useTasks, Task } from "@/context/tasks-context";
import { calcGoalProgress, useGoals } from "@/context/goals-context";
import { useAuth } from "@/context/auth-context";
import { useLanguage } from "@/i18n";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const { t, dir, isRTL, language } = useLanguage();

  const { getTodayTasks, updateTask, tasks, isLoading: tasksLoading, fetchTasks } = useTasks();
  const { goals, isLoading: goalsLoading, fetchGoals } = useGoals();

  // Refresh data on mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
      fetchGoals();
    }
  }, [isAuthenticated, fetchTasks, fetchGoals]);

  // ✅ مهام اليوم الحقيقي
  const todayTasks = getTodayTasks();

  // Calculate real stats
  const stats = useMemo(() => {
    const completedTasks = tasks.filter((t) => t.completed).length;
    const totalTasks = tasks.length;
    const productivity = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const goalsWithProgress = goals.map((g) => ({
      ...g,
      progress: calcGoalProgress(g.steps),
    }));
    const completedGoals = goalsWithProgress.filter((g) => g.progress === 100).length;
    const totalGoals = goals.length;

    return {
      completedTasks,
      totalTasks,
      productivity,
      completedGoals,
      totalGoals,
    };
  }, [tasks, goals]);

  const activeGoals = useMemo(() => {
    return goals
      .map((g) => ({ ...g, progress: calcGoalProgress(g.steps) }))
      .filter((g) => g.progress < 100);
  }, [goals]);

  // ===============================
  // ✅ Mood Notes (Optional)
  // ===============================
  const MOOD_NOTE_KEY = "motivai_mood_note";
  const [moodNote, setMoodNote] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(MOOD_NOTE_KEY);
      if (saved) setMoodNote(saved);
    } catch {
      // ignore
    }
  }, []);

  const saveMoodNote = () => {
    try {
      localStorage.setItem(MOOD_NOTE_KEY, moodNote);
      toast({
        title: t('dashboard.moodNoteSaved'),
        description: t('dashboard.moodNoteSavedDesc'),
      });
    } catch {
      toast({
        title: t('dashboard.moodNoteError'),
        description: t('dashboard.moodNoteErrorDesc'),
        variant: "destructive",
      });
    }
  };

  // ===============================
  // ✅ Edit Dialog State
  // ===============================
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);

  const editingTask = useMemo(
    () => todayTasks.find((t) => t.id === editingTaskId) ?? null,
    [todayTasks, editingTaskId]
  );

  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editTime, setEditTime] = useState("");

  const openEdit = (task: Task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setEditDate(task.dueDate);
    setEditTime(task.time);
    setIsEditOpen(true);
  };

  const closeEdit = () => {
    setIsEditOpen(false);
    setEditingTaskId(null);
  };

  const saveEdit = () => {
    if (!editingTaskId) return;
    if (!editTitle.trim()) return;

    updateTask(editingTaskId, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      dueDate: editDate,
      time: editTime,
    });

    closeEdit();
  };

  return (
    <div className={`min-h-screen bg-background p-3 sm:p-6 ${isRTL ? 'rtl' : 'ltr'}`} dir={dir}>
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold text-foreground">
              {t('dashboard.welcome')}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              {t('dashboard.welcomeMessage')}
            </p>
          </div>
        </div>

        

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {t('dashboard.goalsAchieved')}
                  </p>
                  <p className="text-lg sm:text-2xl font-bold">
                    {stats.completedGoals}/{stats.totalGoals}
                  </p>
                </div>
                <Target className="w-6 h-6 sm:w-8 sm:h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border-purple-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {t('dashboard.productivityLevel')}
                  </p>
                  <p className="text-lg sm:text-2xl font-bold">{stats.productivity}%</p>
                </div>
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-cyan-500/10 to-green-500/10 border-cyan-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {t('dashboard.todayTasks')}
                  </p>
                  <p className="text-lg sm:text-2xl font-bold">
                    {todayTasks.filter((task) => task.completed).length}/{todayTasks.length}
                  </p>
                </div>
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Today's Tasks */}
          <Card className="lg:col-span-2 order-1">
            <CardHeader className="px-4 py-3 sm:px-6 sm:py-4">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                {t('dashboard.todayTasks')}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2 sm:space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
              {todayTasks.length === 0 ? (
                <div className="text-sm text-muted-foreground text-center py-6">
                  {t('dashboard.noTasksToday')}
                </div>
              ) : (
                todayTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-center justify-between p-2 sm:p-4 rounded-lg border transition-all ${
                      task.completed
                        ? "bg-success/10 border-success/20"
                        : "bg-card hover:bg-accent/50"
                    }`}
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div
                        className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 ${
                          task.completed
                            ? "bg-success border-success"
                            : "border-muted-foreground"
                        }`}
                      />
                      <div>
                        <p
                          className={`text-xs sm:text-sm ${
                            task.completed ? "line-through text-muted-foreground" : ""
                          }`}
                        >
                          {task.title}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-[10px] sm:text-xs text-muted-foreground">
                            {task.dueDate}
                          </span>
                          <span className="text-[10px] sm:text-xs text-muted-foreground">
                            {task.time}
                          </span>
                          <Badge variant="outline" className="text-[10px] sm:text-xs">
                            {task.estimatedTime}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 sm:h-8 text-xs sm:text-sm px-2 sm:px-3"
                      onClick={() => openEdit(task)}
                    >
                      {t('common.edit')}
                    </Button>
                  </div>
                ))
              )}

              <Button
                className="w-full text-xs sm:text-sm h-8 sm:h-9"
                variant="outline"
                onClick={() => navigate("/tasks")}
              >
                {t('tasks.title')}
              </Button>
            </CardContent>
          </Card>

          {/* ✅ Right Column: Notes + Goals */}
          <div className="order-2 lg:order-3 space-y-4 sm:space-y-6">
            {/* Notes Card */}
            <Card className="border-border/60">
              <CardHeader className="px-4 py-3 sm:px-6 sm:py-4">
                <CardTitle className="text-base sm:text-lg">
                 {t('dashboard.moodNote')}
                </CardTitle>
              </CardHeader>

              <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6 space-y-3">
                <Input
                  value={moodNote}
                  onChange={(e) => setMoodNote(e.target.value)}
                  placeholder={t('dashboard.moodNotePlaceholder')}
                  className="h-11 bg-background/60"
                />


                <Button
                  type="button"
                  onClick={saveMoodNote}
                  className="w-full h-11 bg-gradient-ai hover:opacity-90"
                >
                  {t('dashboard.saveMoodNote')}
                </Button>
              </CardContent>
            </Card>

            {/* Goals Progress */}
            <Card>
              <CardHeader className="px-4 py-3 sm:px-6 sm:py-4">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Target className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t('dashboard.activeGoals')}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4 sm:space-y-6 px-4 pb-4 sm:px-6 sm:pb-6">
                {activeGoals.length === 0 ? (
                  <div className="text-sm text-muted-foreground text-center py-6">
                    {t('dashboard.noActiveGoals')} ✅
                  </div>
                ) : (
                  activeGoals.map((goal) => (
                    <div key={goal.id} className="space-y-1.5 sm:space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-xs sm:text-sm">{goal.title}</p>
                        <span className="text-xs sm:text-sm text-muted-foreground">
                          {new Date(goal.endDate).toLocaleDateString(language === 'ar' ? 'ar-SA' : language === 'fr' ? 'fr-FR' : 'en-US')}
                        </span>
                      </div>
                      <Progress value={goal.progress} className="h-1.5 sm:h-2" />
                      <p className={`text-xs sm:text-sm text-muted-foreground ${isRTL ? 'text-left' : 'text-right'}`}>
                        {goal.progress}%
                      </p>
                    </div>
                  ))
                )}

                <Button
                  className="w-full text-xs sm:text-sm h-8 sm:h-9"
                  variant="outline"
                  onClick={() => navigate("/goals")}
                >
                  {t('dashboard.viewAllGoals')}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* ✅ Edit Task Dialog */}
      <Dialog
        open={isEditOpen}
        onOpenChange={(open) => (open ? setIsEditOpen(true) : closeEdit())}
      >
        <DialogContent className={`sm:max-w-md ${isRTL ? 'rtl' : 'ltr'}`} dir={dir}>
          <DialogHeader>
            <DialogTitle>{t('dashboard.editTask')}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="taskTitle">{t('dashboard.taskTitle')}</Label>
              <Input
                id="taskTitle"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder={t('tasks.taskNamePlaceholder')}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="taskDesc">{t('dashboard.taskDescription')}</Label>
              <Input
                id="taskDesc"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder={t('tasks.descriptionPlaceholder')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="taskDate">{t('dashboard.taskDate')}</Label>
                <Input
                  id="taskDate"
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="taskTime">{t('dashboard.taskTime')}</Label>
                <Input
                  id="taskTime"
                  type="time"
                  value={editTime}
                  onChange={(e) => setEditTime(e.target.value)}
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={closeEdit}>
              {t('common.cancel')}
            </Button>
            <Button onClick={saveEdit} disabled={!editTitle.trim()}>
              {t('common.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
