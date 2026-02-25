import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  AlertCircle,
  Pencil,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useTasks, Task } from "@/context/tasks-context";
import { useLanguage } from "@/i18n";

// helper: today => YYYY-MM-DD
const getTodayISODate = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const Tasks = () => {
  const { tasks, addTask, updateTask, removeTask, toggleComplete } = useTasks();
  const { t, dir, isRTL, language } = useLanguage();

  const locale = language === "ar" ? "ar-SA" : "en-US";
  const formatDate = (isoDate: string) => new Date(isoDate).toLocaleDateString(locale);

  type TaskFilter = "all" | "completed" | "pending";
  type TaskView = "list" | "board";

  const [filter, setFilter] = useState<TaskFilter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState<TaskView>("list");

  const isTaskFilter = (v: string): v is TaskFilter => v === "all" || v === "completed" || v === "pending";
  const isTaskView = (v: string): v is TaskView => v === "list" || v === "board";

  // =========================
  // ✅ Add/Edit Dialog State
  // =========================
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [time, setTime] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("");

  // =========================
  // ✅ Delete Dialog
  // =========================
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingTaskId, setDeletingTaskId] = useState<number | null>(null);

  const deletingTask = deletingTaskId
    ? tasks.find((t) => t.id === deletingTaskId) ?? null
    : null;

  // =========================
  // ✅ Completion Note Dialog
  // =========================
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [noteTaskId, setNoteTaskId] = useState<number | null>(null);
  const [completionNote, setCompletionNote] = useState("");

  const noteTask = noteTaskId
    ? tasks.find((t) => t.id === noteTaskId) ?? null
    : null;

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setTime("");
    setEstimatedTime("");
    setEditingId(null);
  };

  const openAdd = () => {
    setMode("add");
    resetForm();
    setDueDate(getTodayISODate());
    setIsDialogOpen(true);
  };

  const openEdit = (task: Task) => {
    setMode("edit");
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
    setDueDate(task.dueDate);
    setTime(task.time);
    setEstimatedTime(task.estimatedTime || "");
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setTimeout(() => resetForm(), 150);
  };

  const openDeleteTask = (task: Task) => {
    setDeletingTaskId(task.id);
    setIsDeleteOpen(true);
  };

  const closeDeleteTask = () => {
    setIsDeleteOpen(false);
    setDeletingTaskId(null);
  };

  const confirmDeleteTask = () => {
    if (!deletingTaskId) return;
    removeTask(deletingTaskId);

    if (editingId === deletingTaskId) closeDialog();
    closeDeleteTask();
  };

  const isValid = title.trim() && dueDate && time;

  const handleSave = () => {
    if (!isValid) return;

    if (mode === "add") {
      addTask({
        title: title.trim(),
        description: description.trim(),
        dueDate,
        time,
        estimatedTime: estimatedTime.trim() || "—",
        completed: false,
      });
      closeDialog();
      return;
    }

    if (mode === "edit" && editingId) {
      updateTask(editingId, {
        title: title.trim(),
        description: description.trim(),
        dueDate,
        time,
        estimatedTime: estimatedTime.trim() || "—",
      });
      closeDialog();
    }
  };

  // =========================
  // ✅ Completion Note handlers
  // =========================
  const openCompletionNote = (task: Task) => {
    setNoteTaskId(task.id);

    // If Task has a completionNote field, show it when opening the dialog
    setCompletionNote(task.completionNote || "");

    setIsNoteOpen(true);
  };

  const closeCompletionNote = () => {
    setIsNoteOpen(false);
    setCompletionNote("");
    setNoteTaskId(null);
  };

  const saveCompletionNote = () => {
    if (!noteTaskId) return;

    // Store the note on the task itself (you may want to add completionNote to the Task type in context)
    updateTask(noteTaskId, {
      completionNote: completionNote.trim(),
      // If you'd like to store the completion timestamp:
      // completedAt: new Date().toISOString(),
    });

    closeCompletionNote();
  };

  /**
    * Desired behavior:
    * - When marking "Completed", open the notes dialog
    * - When unmarking (back to pending), do it without the dialog
   */
  const handleToggleComplete = (task: Task) => {
    const willBecomeCompleted = !task.completed;
    toggleComplete(task.id);

    if (willBecomeCompleted) {
      // Open the dialog immediately after the change
      openCompletionNote(task);
    }
  };

  // =========================
  // ✅ Filtering
  // =========================
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === "completed" && !task.completed) return false;
      if (filter === "pending" && task.completed) return false;

      if (
        searchTerm &&
        !task.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !(task.description || "").toLowerCase().includes(searchTerm.toLowerCase())
      )
        return false;

      return true;
    });
  }, [tasks, filter, searchTerm]);

  const pendingTasks = filteredTasks.filter((t) => !t.completed);
  const doneTasks = filteredTasks.filter((t) => t.completed);

  return (
    <div className={`min-h-screen bg-background p-3 sm:p-6 ${isRTL ? "rtl" : "ltr"}`} dir={dir}>
      <div className="max-w-7xl mx-auto space-y-3 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold text-foreground mb-3">
              {t("tasks.headerTitle")}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              {t("tasks.headerSubtitle")}
            </p>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              type="button"
              className="bg-gradient-ai hover:opacity-90 text-sm sm:text-base flex-1 sm:flex-none"
              onClick={openAdd}
            >
              <Plus className={`w-3 h-3 sm:w-4 sm:h-4 ${isRTL ? "ml-1 sm:ml-2" : "mr-1 sm:mr-2"}`} />
              {t("tasks.newTask")}
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className={`absolute ${isRTL ? "right-3" : "left-3"} top-2.5 h-4 w-4 text-muted-foreground`} />
                <Input
                  placeholder={t("tasks.searchPlaceholder")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`${isRTL ? "pr-10" : "pl-10"} w-full h-9 sm:h-10 text-sm`}
                />
              </div>
            </div>

            <div className="hidden sm:flex gap-2 w-full sm:w-auto">
              <Select
                value={filter}
                onValueChange={(v) => {
                  if (isTaskFilter(v)) setFilter(v);
                }}
              >
                <SelectTrigger className="flex-1 sm:w-[170px] h-10">
                  <SelectValue placeholder={t("common.filter")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("tasks.filters.all")}</SelectItem>
                  <SelectItem value="completed">{t("tasks.filters.completed")}</SelectItem>
                  <SelectItem value="pending">{t("tasks.filters.pending")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* View Tabs */}
        <Tabs
          value={view}
          onValueChange={(v) => {
            if (isTaskView(v)) setView(v);
          }}
          className="w-full"
        >
          <div className="flex justify-end">
            <TabsList className="grid w-fit grid-cols-2 h-8 sm:h-10">
              <TabsTrigger value="list" className="text-xs sm:text-sm px-4">
                {t("tasks.views.list")}
              </TabsTrigger>
              <TabsTrigger value="board" className="text-xs sm:text-sm px-4">
                {t("tasks.views.board")}
              </TabsTrigger>
            </TabsList>
          </div>

          {/* LIST */}
          <TabsContent value="list" className="space-y-4">
            {filteredTasks.map((task) => (
              <Card
                key={task.id}
                className={`transition-all hover:shadow-medium ${
                  task.completed ? "opacity-75" : ""
                }`}
              >
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-start gap-4 ltr">
                    {/* Edit/Delete buttons on the left */}
                    <div className="flex items-center gap-2 mt-1">
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => openDeleteTask(task)}
                        className="gap-2 shrink-0"
                      >
                        {t("common.delete")}
                      </Button>
                      {!task.completed ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => openEdit(task)}
                          className="gap-2 shrink-0"
                        >
                          <Pencil className="w-4 h-4" />
                          {t("common.edit")}
                        </Button>
                      ) : null}
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-3 rtl">
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <h3
                            className={`font-semibold ${
                              task.completed
                                ? "line-through text-muted-foreground"
                                : ""
                            }`}
                          >
                            {task.title}
                          </h3>

                          {task.description ? (
                            <p className="text-sm text-muted-foreground mt-1">
                              {task.description}
                            </p>
                          ) : null}

                          {/* Show completionNote after completion (if available) */}
                          {task.completionNote ? (
                            <p className="text-xs text-muted-foreground mt-2">
                              <span className="font-medium">{t("tasks.completionNoteLabel")}:</span>{" "}
                              {task.completionNote}
                            </p>
                          ) : null}

                          <div className="flex flex-wrap items-center gap-2 mt-3">
                            <Badge
                              variant="outline"
                              className="flex items-center gap-1"
                            >
                              <Calendar className="w-3 h-3" />
                              {formatDate(task.dueDate)}
                            </Badge>

                            <Badge
                              variant="outline"
                              className="flex items-center gap-1"
                            >
                              <Clock className="w-3 h-3" />
                              {task.time}
                            </Badge>

                            <Badge variant="outline" className="flex items-center gap-1">
                              {task.estimatedTime}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Check button: opens the dialog on completion */}
                    <button
                      type="button"
                      className="mt-1 shrink-0"
                      onClick={() => handleToggleComplete(task)}
                      title={task.completed ? t("tasks.markIncomplete") : t("tasks.markComplete")}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      ) : (
                        <Circle className="w-5 h-5 text-muted-foreground hover:text-primary" />
                      )}
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* BOARD */}
          <TabsContent value="board">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-center p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg">
                  {t("tasks.board.pending")} ({pendingTasks.length})
                </h3>

                {pendingTasks.map((task) => (
                  <Card key={task.id} className="hover:shadow-medium transition-all">
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <h4 className="font-medium">{task.title}</h4>
                          {task.description ? (
                            <p className="text-xs text-muted-foreground mt-1">
                              {task.description}
                            </p>
                          ) : null}

                          <div className="flex flex-wrap items-center gap-2 mt-3">
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDate(task.dueDate)}
                            </span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {task.time}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {task.estimatedTime}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-center p-4 bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-lg">
                  {t("tasks.board.completed")} ({doneTasks.length})
                </h3>

                {doneTasks.map((task) => (
                  <Card key={task.id} className="opacity-80">
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <h4 className="font-medium line-through">{task.title}</h4>
                          {task.description ? (
                            <p className="text-xs text-muted-foreground mt-1 line-through">
                              {task.description}
                            </p>
                          ) : null}

                          {task.completionNote ? (
                            <p className="text-xs text-muted-foreground mt-2">
                              <span className="font-medium">{t("tasks.completionNoteLabel")}:</span>{" "}
                              {task.completionNote}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Empty State */}
        {filteredTasks.length === 0 && (
          <Card className="p-12 text-center">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t("tasks.noTasks")}</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm ? t("tasks.empty.search") : t("tasks.addFirstTask")}
            </p>
            <Button type="button" onClick={openAdd}>
              <Plus className={`w-4 h-4 ${isRTL ? "ml-2" : "mr-2"}`} />
              {t("tasks.addTask")}
            </Button>
          </Card>
        )}
      </div>

      {/* ✅ Add/Edit Dialog */}
      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => (open ? setIsDialogOpen(true) : closeDialog())}
      >
        <DialogContent className="sm:max-w-lg rtl">
          <DialogHeader>
            <DialogTitle>{mode === "add" ? t("tasks.newTask") : t("tasks.editTask")}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">{t("tasks.taskName")}</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t("tasks.taskNamePlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="desc">{t("tasks.description")}</Label>
              <Input
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("tasks.descriptionPlaceholder")}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="date">{t("tasks.dueDate")}</Label>
                <Input
                  id="date"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">{t("tasks.dueTime")}</Label>
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hours">{t("tasks.estimatedTime")}</Label>
              <Input
                id="hours"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
                placeholder={t("tasks.estimatedTimePlaceholder")}
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeDialog}>
              {t("common.cancel")}
            </Button>
            <Button type="button" onClick={handleSave} disabled={!isValid}>
              {mode === "add" ? t("common.add") : t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ✅ Delete Task Dialog */}
      <Dialog
        open={isDeleteOpen}
        onOpenChange={(open) => (open ? setIsDeleteOpen(true) : closeDeleteTask())}
      >
        <DialogContent className="sm:max-w-md rtl">
          <DialogHeader>
            <DialogTitle>{t("common.confirm")}</DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground">
            {deletingTask?.title
              ? t("tasks.deleteConfirmWithTitle", { title: deletingTask.title })
              : t("tasks.deleteConfirm")}
          </p>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={closeDeleteTask}>
              {t("common.cancel")}
            </Button>
            <Button type="button" variant="destructive" onClick={confirmDeleteTask}>
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Completion Note Dialog (Input, not Textarea) */}
      <Dialog open={isNoteOpen} onOpenChange={(open) => (open ? setIsNoteOpen(true) : closeCompletionNote())}>
        <DialogContent className="sm:max-w-md rtl">
          <DialogHeader>
            <DialogTitle className="text-right pr-5">{t("tasks.completionDialog.title")}</DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {noteTask?.title ? (
                <>
                  {t("tasks.completionDialog.completedTask")}{" "}
                  <span className="font-medium text-foreground">"{noteTask.title}"</span>
                </>
              ) : (
                t("tasks.completionDialog.completed")
              )}
            </p>

            <Input
              value={completionNote}
              onChange={(e) => setCompletionNote(e.target.value)}
              placeholder={t("tasks.completionDialog.notePlaceholder")}
              className="h-11 bg-background/60"
            />

            <Button
              type="button"
              onClick={saveCompletionNote}
              className="w-full h-11 bg-gradient-ai hover:opacity-90"
            >
              {t("tasks.completionDialog.save")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Tasks;
