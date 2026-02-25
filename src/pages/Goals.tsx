import { useMemo, useState } from "react";
import {
  Plus,
  Target,
  Calendar,
  TrendingUp,
  Award,
  Brain,
  Pencil,
  CheckCircle2,
  Circle,
  AlertCircle,
  Clock,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { calcGoalProgress, Goal, Step, useGoals } from "@/context/goals-context";
import { useLanguage } from "@/i18n";


type Filter = "all" | "active" | "completed";

const todayISO = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const clampISODate = (date: string, min: string, max: string) => {
  if (date < min) return min;
  if (date > max) return max;
  return date;
};


const isDateWithin = (date: string, start: string, end: string) => {
  // ISO format compare works lexicographically
  return date >= start && date <= end;
};

const Goals = () => {
  const { t, dir, isRTL, language } = useLanguage();
  const locale = language === "ar" ? "ar-SA" : "en-US";
  const formatDate = (isoDate: string) => new Date(isoDate).toLocaleDateString(locale);

  const [filter, setFilter] = useState<Filter>("all");

  // =========================
  // ✅ Goals State
  // =========================
  const { goals, setGoals } = useGoals();

  // Recalculate progress whenever steps change
  const computedGoals = useMemo(() => {
    return goals.map((g) => ({
      ...g,
      progress: calcGoalProgress(g.steps),
    }));
  }, [goals]);

  // =========================
  // ✅ Goal Dialog State (Add/Edit)
  // =========================
  const [isGoalDialogOpen, setIsGoalDialogOpen] = useState(false);
  const [goalMode, setGoalMode] = useState<"add" | "edit">("add");
  const [editingGoalId, setEditingGoalId] = useState<number | null>(null);

  const [goalTitle, setGoalTitle] = useState("");
  const [goalDescription, setGoalDescription] = useState("");
  const [goalStart, setGoalStart] = useState("");
  const [goalEnd, setGoalEnd] = useState("");
  const [isDeleteGoalOpen, setIsDeleteGoalOpen] = useState(false);
  const [deletingGoalId, setDeletingGoalId] = useState<number | null>(null);

  const deletingGoal = deletingGoalId
    ? goals.find((g) => g.id === deletingGoalId) ?? null
    : null;

  const resetGoalForm = () => {
    setGoalTitle("");
    setGoalDescription("");
    setGoalStart("");
    setGoalEnd("");
    setEditingGoalId(null);
  };

  const openAddGoal = () => {
    setGoalMode("add");
    resetGoalForm();
    setGoalStart(todayISO());
    setGoalEnd(todayISO());
    setIsGoalDialogOpen(true);
  };

  const openEditGoal = (goal: Goal) => {
    setGoalMode("edit");
    setEditingGoalId(goal.id);
    setGoalTitle(goal.title);
    setGoalDescription(goal.description);
    setGoalStart(goal.startDate);
    setGoalEnd(goal.endDate);
    setIsGoalDialogOpen(true);
  };

  const closeGoalDialog = () => {
    setIsGoalDialogOpen(false);
    setTimeout(() => resetGoalForm(), 150);
  };

  const goalValid =
    goalTitle.trim() &&
    goalStart &&
    goalEnd &&
    goalStart <= goalEnd;

  const saveGoal = () => {
    if (!goalValid) return;

    if (goalMode === "add") {
      const newGoal: Goal = {
        id: Date.now(),
        title: goalTitle.trim(),
        description: goalDescription.trim(),
        startDate: goalStart,
        endDate: goalEnd,
        progress: 0,
        steps: [],
      };
      setGoals((prev) => [newGoal, ...prev]);
      closeGoalDialog();
      return;
    }

    if (goalMode === "edit" && editingGoalId) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === editingGoalId
            ? {
                ...g,
                title: goalTitle.trim(),
                description: goalDescription.trim(),
                startDate: goalStart,
                endDate: goalEnd,
                // If some steps end up outside the date range after editing,
                // keep them as-is; but adding/editing steps should be constrained by the range.
              }
            : g
        )
      );
      closeGoalDialog();
    }
  };

  // =========================
  // ✅ Step Dialog State (Add/Edit) — same style as Tasks
  // =========================
  const [isStepDialogOpen, setIsStepDialogOpen] = useState(false);
  const [stepMode, setStepMode] = useState<"add" | "edit">("add");
  const [stepGoalId, setStepGoalId] = useState<number | null>(null);
  const [editingStepId, setEditingStepId] = useState<number | null>(null);

  const [stepTitle, setStepTitle] = useState("");
  const [stepDescription, setStepDescription] = useState("");
  const [stepDate, setStepDate] = useState("");
  const [stepTime, setStepTime] = useState("");
  const [stepEstimated, setStepEstimated] = useState("");

  const currentGoalForStep = useMemo(() => {
    if (!stepGoalId) return null;
    return computedGoals.find((g) => g.id === stepGoalId) ?? null;
  }, [computedGoals, stepGoalId]);

  const resetStepForm = () => {
    setStepTitle("");
    setStepDescription("");
    setStepDate("");
    setStepTime("");
    setStepEstimated("");
    setEditingStepId(null);
  };

  const openAddStep = (goal: Goal) => {
    setStepMode("add");
    setStepGoalId(goal.id);
    resetStepForm();
    // Default date within the goal range
    setStepDate(clampISODate(todayISO(), goal.startDate, goal.endDate));
    setStepTime("10:00");
    setIsStepDialogOpen(true);
  };

  const openEditStep = (goal: Goal, step: Step) => {
    setStepMode("edit");
    setStepGoalId(goal.id);
    setEditingStepId(step.id);
    setStepTitle(step.title);
    setStepDescription(step.description);
    setStepDate(step.dueDate);
    setStepTime(step.time);
    setStepEstimated(step.estimatedTime);
    setIsStepDialogOpen(true);
  };

  const closeStepDialog = () => {
    setIsStepDialogOpen(false);
    setTimeout(() => resetStepForm(), 150);
  };

  const openDeleteGoal = (goal: Goal) => {
    setDeletingGoalId(goal.id);
    setIsDeleteGoalOpen(true);
  };

  const closeDeleteGoal = () => {
    setIsDeleteGoalOpen(false);
    setDeletingGoalId(null);
  };

  const confirmDeleteGoal = () => {
    if (!deletingGoalId) return;

    setGoals((prev) => prev.filter((g) => g.id !== deletingGoalId));

    if (editingGoalId === deletingGoalId) closeGoalDialog();
    if (stepGoalId === deletingGoalId) {
      closeStepDialog();
      setStepGoalId(null);
    }

    closeDeleteGoal();
  };

  const stepValid =
    stepTitle.trim() &&
    stepGoalId &&
    currentGoalForStep &&
    stepDate &&
    stepTime &&
    isDateWithin(stepDate, currentGoalForStep.startDate, currentGoalForStep.endDate);

  const saveStep = () => {
    if (!stepValid || !currentGoalForStep || !stepGoalId) return;

    if (stepMode === "add") {
      const newStep: Step = {
        id: Date.now(),
        title: stepTitle.trim(),
        description: stepDescription.trim(),
        dueDate: stepDate,
        time: stepTime,
        estimatedTime: stepEstimated.trim() || "—",
        completed: false,
      };

      setGoals((prev) =>
        prev.map((g) =>
          g.id === stepGoalId ? { ...g, steps: [newStep, ...g.steps] } : g
        )
      );
      closeStepDialog();
      return;
    }

    if (stepMode === "edit" && editingStepId) {
      setGoals((prev) =>
        prev.map((g) => {
          if (g.id !== stepGoalId) return g;
          return {
            ...g,
            steps: g.steps.map((s) =>
              s.id === editingStepId
                ? {
                    ...s,
                    title: stepTitle.trim(),
                    description: stepDescription.trim(),
                    dueDate: stepDate,
                    time: stepTime,
                    estimatedTime: stepEstimated.trim() || "—",
                  }
                : s
            ),
          };
        })
      );
      closeStepDialog();
    }
  };

  const toggleStepComplete = (goalId: number, stepId: number) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === goalId
          ? {
              ...g,
              steps: g.steps.map((s) =>
                s.id === stepId ? { ...s, completed: !s.completed } : s
              ),
            }
          : g
      )
    );
  };

  // =========================
  // ✅ Filter + Stats
  // =========================
  const filteredGoals = useMemo(() => {
    return computedGoals.filter((g) => {
      if (filter === "active" && g.progress === 100) return false;
      if (filter === "completed" && g.progress !== 100) return false;
      return true;
    });
  }, [computedGoals, filter]);

  const stats = useMemo(() => {
    const total = computedGoals.length;
    const completed = computedGoals.filter((g) => g.progress === 100).length;
    const active = total - completed;
    const avgProgress = total
      ? computedGoals.reduce((acc, g) => acc + g.progress, 0) / total
      : 0;
    return { total, active, completed, avgProgress };
  }, [computedGoals]);

  // =========================
  // ✅ UI
  // =========================
  return (
    <div className={`min-h-screen bg-background p-3 sm:p-6 ${isRTL ? "rtl" : "ltr"}`} dir={dir}>
      <div className="max-w-7xl mx-auto space-y-3 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold text-foreground mb-3">
              {t("goals.headerTitle")}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              {t("goals.headerSubtitle")}
            </p>
          </div>

          <div className="flex gap-2">
            <Select value={filter} onValueChange={(v) => setFilter(v as Filter)}>
              <SelectTrigger className="w-[160px] h-10">
                <SelectValue placeholder={t("common.filter")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("goals.filters.all")}</SelectItem>
                <SelectItem value="active">{t("goals.filters.active")}</SelectItem>
                <SelectItem value="completed">{t("goals.filters.completed")}</SelectItem>
              </SelectContent>
            </Select>

            <Button
              type="button"
              className="bg-gradient-ai hover:opacity-90 h-10"
              onClick={openAddGoal}
            >
              <Plus className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
              {t("goals.addGoal")}
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
          <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {t("goals.stats.total")}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold">{stats.total}</p>
                </div>
                <Target className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 border-green-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {t("goals.stats.active")}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold">{stats.active}</p>
                </div>
                <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
            <CardContent className="p-3 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {t("goals.stats.completed")}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold">
                    {stats.completed}
                  </p>
                </div>
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

        </div>

        
        {/* Goals List */}
        <Tabs defaultValue="list" className="w-full">
          <div className="flex justify-end">
            <TabsList className="grid w-fit grid-cols-2 h-9">
              <TabsTrigger value="list" className="px-4 text-sm">
                {t("goals.views.list")}
              </TabsTrigger>
              <TabsTrigger value="kanban" className="px-4 text-sm">
                {t("goals.views.board")}
              </TabsTrigger>
            </TabsList>
          </div>

          {/* LIST */}
          <TabsContent value="list" className="space-y-6">
            {filteredGoals.length === 0 ? (
              <Card className="p-10 text-center">
                <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">{t("goals.empty.filtered")}</p>
              </Card>
            ) : (
              filteredGoals.map((goal) => (
                <Card key={goal.id} className="hover:shadow-medium transition-all">
                  <CardContent className="p-4 sm:p-6 space-y-4">
                    {/* Header — edit goal button on the left */}
                    <div className="flex flex-col sm:flex-row-reverse items-start justify-between gap-3">
                      {/* Goal content on the right */}
                      <div className="flex-1 w-full">
                        <h3 className="text-lg sm:text-xl font-semibold text-right">
                          {goal.title}
                        </h3>

                        {/* Goal description */}
                        <p className="text-muted-foreground mt-2 whitespace-pre-wrap">
                          {goal.description}
                        </p>

                        {/* Start/end dates under the description */}
                        <div className="flex flex-wrap items-center gap-2 mt-3 justify-end">
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {t("goals.dates.start")}:{" "}
                            {formatDate(goal.startDate)}
                          </Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {t("goals.dates.end")}:{" "}
                            {formatDate(goal.endDate)}
                          </Badge>
                        </div>
                      </div>

                      {/* Action buttons (visually left) */}
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="gap-2"
                          onClick={() => openDeleteGoal(goal)}
                        >
                          {t("common.delete")}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="gap-2"
                          onClick={() => openEditGoal(goal)}
                        >
                          <Pencil className="w-4 h-4" />
                          {t("common.edit")}
                        </Button>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{t("goals.progress")}</span>
                        <span className="text-sm font-medium">{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-3" />
                    </div>

                    {/* Steps Header */}
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{t("goals.steps")}</h4>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => openAddStep(goal)}
                      >
                        <Plus className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
                        {t("goals.addStep")}
                      </Button>
                    </div>

                    {/* Steps List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3" dir="rtl">
                      {goal.steps.length === 0 ? (
                        <div className="text-sm text-muted-foreground">
                          {t("goals.stepsEmpty")}
                        </div>
                      ) : (
                        goal.steps.map((step) => (
                          <div
                            key={step.id}
                            className={`p-3 rounded-lg border transition-all ${
                              step.completed
                                ? "bg-success/10 border-success/20"
                                : "bg-card hover:bg-accent/50"
                            }`}
                          >
                            {/* Desired layout: check on the right, pencil on the left */}
                            <div className="flex flex-row-reverse items-start justify-between gap-3">
                              {/* check (visually right) */}
                              <button
                                type="button"
                                onClick={() => toggleStepComplete(goal.id, step.id)}
                                className="mt-0.5 shrink-0"
                              >
                                {step.completed ? (
                                  <CheckCircle2 className="w-4 h-4 text-success" />
                                ) : (
                                  <Circle className="w-4 h-4 text-muted-foreground" />
                                )}
                              </button>

                              {/* content */}
                              <div className="flex-1">
                                <p
                                  className={`text-sm font-medium ${
                                    step.completed ? "line-through text-muted-foreground" : ""
                                  }`}
                                >
                                  {step.title}
                                </p>

                                {step.description ? (
                                  <p
                                    className={`text-xs mt-1 whitespace-pre-wrap ${
                                      step.completed ? "line-through text-muted-foreground" : "text-muted-foreground"
                                    }`}
                                  >
                                    {step.description}
                                  </p>
                                ) : null}

                                <div className="flex flex-wrap items-center gap-2 mt-2">
                                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {formatDate(step.dueDate)}
                                  </span>
                                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {step.time}
                                  </span>
                                  <span className="text-xs text-muted-foreground">
                                    {step.estimatedTime}
                                  </span>
                                </div>
                              </div>

                              {/* pencil (visually left) */}
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="shrink-0"
                                onClick={() => openEditStep(goal, step)}
                                title={t("common.edit")}
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* AI Suggestion */}
                    {goal.aiSuggestion ? (
                      <div className="bg-gradient-ai/10 rounded-lg p-3 border border-primary/20">
                        <div className="flex items-center gap-2">
                          <Brain className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium">{t("goals.aiSuggestionLabel")}:</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {goal.aiSuggestion}
                        </p>
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* KANBAN */}
          <TabsContent value="kanban">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Planning */}
              <div className="space-y-4">
                <h3 className="font-semibold text-center p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg">
                  {t("goals.kanban.planning")} ({filteredGoals.filter((g) => g.progress < 30).length})
                </h3>
                {filteredGoals
                  .filter((g) => g.progress < 30)
                  .map((g) => (
                    <Card key={g.id} className="hover:shadow-medium transition-all">
                      <CardContent className="p-4 space-y-2">
                        <h4 className="font-medium">{g.title}</h4>
                        <Progress value={g.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {g.progress}% — {formatDate(g.endDate)}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
              </div>

              {/* In Progress */}
              <div className="space-y-4">
                <h3 className="font-semibold text-center p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-lg">
                  {t("goals.kanban.inProgress")} ({filteredGoals.filter((g) => g.progress >= 30 && g.progress < 80).length})
                </h3>
                {filteredGoals
                  .filter((g) => g.progress >= 30 && g.progress < 80)
                  .map((g) => (
                    <Card key={g.id} className="hover:shadow-medium transition-all">
                      <CardContent className="p-4 space-y-2">
                        <h4 className="font-medium">{g.title}</h4>
                        <Progress value={g.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {g.progress}% — {formatDate(g.endDate)}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
              </div>

              {/* Completed */}
              <div className="space-y-4">
                <h3 className="font-semibold text-center p-4 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-lg">
                  {t("goals.kanban.completed")} ({filteredGoals.filter((g) => g.progress === 100).length})
                </h3>
                {filteredGoals
                  .filter((g) => g.progress === 100)
                  .map((g) => (
                    <Card key={g.id} className="hover:shadow-medium transition-all">
                      <CardContent className="p-4 space-y-2">
                        <h4 className="font-medium">{g.title}</h4>
                        <Progress value={g.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {g.progress}% — {formatDate(g.endDate)}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* ========================= */}
      {/* ✅ Goal Dialog (Add/Edit) */}
      {/* ========================= */}
      <Dialog open={isGoalDialogOpen} onOpenChange={setIsGoalDialogOpen}>
        <DialogContent className="sm:max-w-lg rtl">
          <DialogHeader>
            <DialogTitle>{goalMode === "add" ? t("goals.newGoal") : t("goals.editGoal")}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="goalTitle">{t("goals.goalName")}</Label>
              <Input
                id="goalTitle"
                value={goalTitle}
                onChange={(e) => setGoalTitle(e.target.value)}
                placeholder={t("goals.goalNamePlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="goalDesc">{t("goals.description")}</Label>
              <textarea
                id="goalDesc"
                value={goalDescription}
                onChange={(e) => setGoalDescription(e.target.value)}
                className="w-full min-h-[110px] rounded-md border bg-background px-3 py-2 text-sm"
                placeholder={t("goals.descriptionPlaceholder")}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="goalStart">{t("goals.startDate")}</Label>
                <Input
                  id="goalStart"
                  type="date"
                  value={goalStart}
                  onChange={(e) => {
                    const v = e.target.value;
                    setGoalStart(v);
                    // If start date becomes after end date, align end date with start date
                    if (goalEnd && v > goalEnd) setGoalEnd(v);
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goalEnd">{t("goals.endDate")}</Label>
                <Input
                  id="goalEnd"
                  type="date"
                  value={goalEnd}
                  min={goalStart || undefined}
                  onChange={(e) => setGoalEnd(e.target.value)}
                />
              </div>
            </div>

            {!goalValid && (goalTitle || goalStart || goalEnd) ? (
              <p className="text-xs text-destructive">
                {t("goals.validation.invalidGoalDates")}
              </p>
            ) : null}
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeGoalDialog}>
              {t("common.cancel")}
            </Button>
            <Button type="button" onClick={saveGoal} disabled={!goalValid}>
              {goalMode === "add" ? t("common.add") : t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================= */}
      {/* ✅ Step Dialog (Add/Edit) */}
      {/* ========================= */}
      <Dialog open={isStepDialogOpen} onOpenChange={setIsStepDialogOpen}>
        <DialogContent className="sm:max-w-lg rtl">
          <DialogHeader>
            <DialogTitle>{stepMode === "add" ? t("goals.stepDialog.new") : t("goals.stepDialog.edit")}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="stepTitle">{t("goals.stepDialog.stepName")}</Label>
              <Input
                id="stepTitle"
                value={stepTitle}
                onChange={(e) => setStepTitle(e.target.value)}
                placeholder={t("goals.stepDialog.stepNamePlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stepDesc">{t("goals.stepDialog.stepDescription")}</Label>
              <textarea
                id="stepDesc"
                value={stepDescription}
                onChange={(e) => setStepDescription(e.target.value)}
                className="w-full min-h-[110px] rounded-md border bg-background px-3 py-2 text-sm"
                placeholder={t("goals.stepDialog.stepDescriptionPlaceholder")}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="stepDate">{t("tasks.dueDate")}</Label>
                <Input
                  id="stepDate"
                  type="date"
                  value={stepDate}
                  min={currentGoalForStep?.startDate}
                  max={currentGoalForStep?.endDate}
                  onChange={(e) => setStepDate(e.target.value)}
                />
                {currentGoalForStep ? (
                  <p className="text-[11px] text-muted-foreground">
                    {t("goals.stepDialog.allowedRange", {
                      start: currentGoalForStep.startDate,
                      end: currentGoalForStep.endDate,
                    })}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="stepTime">{t("tasks.dueTime")}</Label>
                <Input
                  id="stepTime"
                  type="time"
                  value={stepTime}
                  onChange={(e) => setStepTime(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stepHours">{t("tasks.estimatedTime")}</Label>
              <Input
                id="stepHours"
                value={stepEstimated}
                onChange={(e) => setStepEstimated(e.target.value)}
                placeholder={t("tasks.estimatedTimePlaceholder")}
              />
            </div>

            {currentGoalForStep && stepDate && !isDateWithin(stepDate, currentGoalForStep.startDate, currentGoalForStep.endDate) ? (
              <p className="text-xs text-destructive">
                {t("goals.validation.stepOutOfRange")}
              </p>
            ) : null}
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeStepDialog}>
              {t("common.cancel")}
            </Button>
            <Button type="button" onClick={saveStep} disabled={!stepValid}>
              {stepMode === "add" ? t("common.add") : t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================= */}
      {/* ✅ Delete Goal Dialog */}
      {/* ========================= */}
      <Dialog
        open={isDeleteGoalOpen}
        onOpenChange={(open) => (open ? setIsDeleteGoalOpen(true) : closeDeleteGoal())}
      >
        <DialogContent className="sm:max-w-md rtl">
          <DialogHeader>
            <DialogTitle>{t("common.confirm")}</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground">
            {deletingGoal?.title
              ? t("goals.deleteConfirmWithTitle", { title: deletingGoal.title })
              : t("goals.deleteConfirm")}
          </p>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeDeleteGoal}>
              {t("common.cancel")}
            </Button>
            <Button type="button" variant="destructive" onClick={confirmDeleteGoal}>
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Goals;




