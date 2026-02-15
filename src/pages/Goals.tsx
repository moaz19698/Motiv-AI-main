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


type Filter = "all" | "active" | "completed";

const todayISO = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));


const isDateWithin = (date: string, start: string, end: string) => {
  // ISO format compare works lexicographically
  return date >= start && date <= end;
};

const Goals = () => {
  const [filter, setFilter] = useState<Filter>("all");

  // =========================
  // ✅ Goals State
  // =========================
  const { goals, setGoals } = useGoals();

  // تحديث progress تلقائيًا لما steps تتغير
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
                // لو فيه خطوات خارج المدى بعد تعديل التواريخ، هنسيبها زي ما هي،
                // لكن إضافة/تعديل الخطوة نفسها هتتقيّد بالمدى.
              }
            : g
        )
      );
      closeGoalDialog();
    }
  };

  // =========================
  // ✅ Step Dialog State (Add/Edit) — نفس ستايل Tasks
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
    // افتراضي تاريخ داخل المدى
    setStepDate(clamp(todayISO() as any, goal.startDate as any, goal.endDate as any) as any);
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
    <div className="min-h-screen bg-background p-3 sm:p-6 rtl">
      <div className="max-w-7xl mx-auto space-y-3 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold text-foreground mb-3">
              إدارة الأهداف الذكية
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              كل هدف Roadmap بخطوات واضحة + تواريخ محددة
            </p>
          </div>

          <div className="flex gap-2">
            <Select value={filter} onValueChange={(v) => setFilter(v as Filter)}>
              <SelectTrigger className="w-[160px] h-10">
                <SelectValue placeholder="تصفية" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الأهداف</SelectItem>
                <SelectItem value="active">نشطة</SelectItem>
                <SelectItem value="completed">مكتملة</SelectItem>
              </SelectContent>
            </Select>

            <Button
              type="button"
              className="bg-gradient-ai hover:opacity-90 h-10"
              onClick={openAddGoal}
            >
              <Plus className="w-4 h-4 ml-2" />
              هدف جديد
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
                    إجمالي الأهداف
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
                    أهداف نشطة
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
                    مكتملة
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
                عرض قائمة
              </TabsTrigger>
              <TabsTrigger value="kanban" className="px-4 text-sm">
                عرض لوحة
              </TabsTrigger>
            </TabsList>
          </div>

          {/* LIST */}
          <TabsContent value="list" className="space-y-6">
            {filteredGoals.length === 0 ? (
              <Card className="p-10 text-center">
                <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">لا توجد أهداف مطابقة للتصفية.</p>
              </Card>
            ) : (
              filteredGoals.map((goal) => (
                <Card key={goal.id} className="hover:shadow-medium transition-all">
                  <CardContent className="p-4 sm:p-6 space-y-4">
                    {/* Header — زر تعديل الهدف ناحية الشمال */}
                    <div className="flex flex-col sm:flex-row-reverse items-start justify-between gap-3">
                      {/* محتوى الهدف ناحية اليمين */}
                      <div className="flex-1 w-full">
                        <h3 className="text-lg sm:text-xl font-semibold text-right">
                          {goal.title}
                        </h3>

                        {/* وصف الهدف TextArea */}
                        <p className="text-muted-foreground mt-2 whitespace-pre-wrap">
                          {goal.description}
                        </p>

                        {/* تاريخ البداية/النهاية تحت الوصف */}
                        <div className="flex flex-wrap items-center gap-2 mt-3 justify-end">
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            بداية:{" "}
                            {new Date(goal.startDate).toLocaleDateString("ar-SA")}
                          </Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            نهاية:{" "}
                            {new Date(goal.endDate).toLocaleDateString("ar-SA")}
                          </Badge>
                        </div>
                      </div>

                      {/* أزرار التحكم (يسار بصرياً) */}
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="gap-2"
                          onClick={() => openDeleteGoal(goal)}
                        >
                          حذف
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="gap-2"
                          onClick={() => openEditGoal(goal)}
                        >
                          <Pencil className="w-4 h-4" />
                          تعديل
                        </Button>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">التقدم</span>
                        <span className="text-sm font-medium">{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-3" />
                    </div>

                    {/* Steps Header */}
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">الخطوات</h4>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => openAddStep(goal)}
                      >
                        <Plus className="w-4 h-4 ml-2" />
                        إضافة خطوة
                      </Button>
                    </div>

                    {/* Steps List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3" dir="rtl">
                      {goal.steps.length === 0 ? (
                        <div className="text-sm text-muted-foreground">
                          لا توجد خطوات بعد — ابدأ بإضافة خطوة ✅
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
                            {/* ✅ المطلوب: check يمين + قلم شمال */}
                            <div className="flex flex-row-reverse items-start justify-between gap-3">
                              {/* check (يمين بصرياً) */}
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
                                    {new Date(step.dueDate).toLocaleDateString("ar-SA")}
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

                              {/* pencil (شمال بصرياً) */}
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="shrink-0"
                                onClick={() => openEditStep(goal, step)}
                                title="تعديل"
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
                          <span className="text-sm font-medium">اقتراح ذكي:</span>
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
                  التخطيط ({filteredGoals.filter((g) => g.progress < 30).length})
                </h3>
                {filteredGoals
                  .filter((g) => g.progress < 30)
                  .map((g) => (
                    <Card key={g.id} className="hover:shadow-medium transition-all">
                      <CardContent className="p-4 space-y-2">
                        <h4 className="font-medium">{g.title}</h4>
                        <Progress value={g.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {g.progress}% — {new Date(g.endDate).toLocaleDateString("ar-SA")}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
              </div>

              {/* In Progress */}
              <div className="space-y-4">
                <h3 className="font-semibold text-center p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-lg">
                  قيد التنفيذ ({filteredGoals.filter((g) => g.progress >= 30 && g.progress < 80).length})
                </h3>
                {filteredGoals
                  .filter((g) => g.progress >= 30 && g.progress < 80)
                  .map((g) => (
                    <Card key={g.id} className="hover:shadow-medium transition-all">
                      <CardContent className="p-4 space-y-2">
                        <h4 className="font-medium">{g.title}</h4>
                        <Progress value={g.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {g.progress}% — {new Date(g.endDate).toLocaleDateString("ar-SA")}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
              </div>

              {/* Completed */}
              <div className="space-y-4">
                <h3 className="font-semibold text-center p-4 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-lg">
                  مكتملة ({filteredGoals.filter((g) => g.progress === 100).length})
                </h3>
                {filteredGoals
                  .filter((g) => g.progress === 100)
                  .map((g) => (
                    <Card key={g.id} className="hover:shadow-medium transition-all">
                      <CardContent className="p-4 space-y-2">
                        <h4 className="font-medium">{g.title}</h4>
                        <Progress value={g.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {g.progress}% — {new Date(g.endDate).toLocaleDateString("ar-SA")}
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
            <DialogTitle>{goalMode === "add" ? "إضافة هدف جديد" : "تعديل الهدف"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="goalTitle">اسم الهدف</Label>
              <Input
                id="goalTitle"
                value={goalTitle}
                onChange={(e) => setGoalTitle(e.target.value)}
                placeholder="اكتب اسم الهدف"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="goalDesc">وصف الهدف</Label>
              <textarea
                id="goalDesc"
                value={goalDescription}
                onChange={(e) => setGoalDescription(e.target.value)}
                className="w-full min-h-[110px] rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="اكتب وصف الهدف"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="goalStart">تاريخ البداية</Label>
                <Input
                  id="goalStart"
                  type="date"
                  value={goalStart}
                  onChange={(e) => {
                    const v = e.target.value;
                    setGoalStart(v);
                    // لو البداية اتغيرت وبقت بعد النهاية، خلّي النهاية تساوي البداية
                    if (goalEnd && v > goalEnd) setGoalEnd(v);
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="goalEnd">تاريخ النهاية</Label>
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
                تأكد من كتابة اسم الهدف وأن تاريخ البداية ≤ تاريخ النهاية.
              </p>
            ) : null}
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeGoalDialog}>
              إلغاء
            </Button>
            <Button type="button" onClick={saveGoal} disabled={!goalValid}>
              {goalMode === "add" ? "إضافة" : "حفظ"}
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
            <DialogTitle>{stepMode === "add" ? "إضافة خطوة جديدة" : "تعديل الخطوة"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="stepTitle">اسم الخطوة</Label>
              <Input
                id="stepTitle"
                value={stepTitle}
                onChange={(e) => setStepTitle(e.target.value)}
                placeholder="اكتب اسم الخطوة"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stepDesc">وصف الخطوة</Label>
              <textarea
                id="stepDesc"
                value={stepDescription}
                onChange={(e) => setStepDescription(e.target.value)}
                className="w-full min-h-[110px] rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="وصف مختصر للخطوة (اختياري)"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="stepDate">التاريخ</Label>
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
                    مسموح من {currentGoalForStep.startDate} إلى {currentGoalForStep.endDate}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="stepTime">الساعة</Label>
                <Input
                  id="stepTime"
                  type="time"
                  value={stepTime}
                  onChange={(e) => setStepTime(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stepHours">عدد الساعات (اختياري)</Label>
              <Input
                id="stepHours"
                value={stepEstimated}
                onChange={(e) => setStepEstimated(e.target.value)}
                placeholder='مثال: "2 ساعة"'
              />
            </div>

            {currentGoalForStep && stepDate && !isDateWithin(stepDate, currentGoalForStep.startDate, currentGoalForStep.endDate) ? (
              <p className="text-xs text-destructive">
                تاريخ الخطوة لازم يكون داخل فترة الهدف (من تاريخ البداية إلى تاريخ النهاية).
              </p>
            ) : null}
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeStepDialog}>
              إلغاء
            </Button>
            <Button type="button" onClick={saveStep} disabled={!stepValid}>
              {stepMode === "add" ? "إضافة" : "حفظ"}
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
            <DialogTitle>تأكيد الحذف</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground">
            هل أنت متأكد من حذف الهدف
            {deletingGoal?.title ? (
              <span className="font-medium text-foreground"> "{deletingGoal.title}"</span>
            ) : null}
            ؟ لن يمكنك التراجع.
          </p>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeDeleteGoal}>
              إلغاء
            </Button>
            <Button type="button" variant="destructive" onClick={confirmDeleteGoal}>
              حذف
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Goals;




