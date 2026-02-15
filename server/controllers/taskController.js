const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');

// @desc    الحصول على جميع المهام
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.user._id });
  res.json(tasks);
});

// @desc    الحصول على مهمة واحدة
// @route   GET /api/tasks/:id
// @access  Private
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    res.json(task);
  } else {
    res.status(404);
    throw new Error('المهمة غير موجودة');
  }
});

// @desc    إنشاء مهمة جديدة
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  const { title, description, priority, category, dueDate, time, estimatedTime, tags, completionNote } = req.body;

  const task = await Task.create({
    title,
    description,
    priority,
    category: category || 'عامة',
    dueDate,
    time,
    estimatedTime,
    tags,
    completionNote,
    user: req.user._id,
  });

  if (task) {
    res.status(201).json(task);
  } else {
    res.status(400);
    throw new Error('بيانات المهمة غير صالحة');
  }
});

// @desc    تحديث مهمة
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    task.title = req.body.title || task.title;
    task.description = req.body.description !== undefined ? req.body.description : task.description;
    task.priority = req.body.priority || task.priority;
    task.category = req.body.category || task.category;
    task.dueDate = req.body.dueDate || task.dueDate;
    task.time = req.body.time || task.time;
    task.estimatedTime = req.body.estimatedTime || task.estimatedTime;
    task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;
    task.tags = req.body.tags || task.tags;
    task.aiSuggestion = req.body.aiSuggestion || task.aiSuggestion;
    task.completionNote = req.body.completionNote !== undefined ? req.body.completionNote : task.completionNote;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } else {
    res.status(404);
    throw new Error('المهمة غير موجودة');
  }
});

// @desc    حذف مهمة
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    await task.deleteOne();
    res.json({ message: 'تم حذف المهمة' });
  } else {
    res.status(404);
    throw new Error('المهمة غير موجودة');
  }
});

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};