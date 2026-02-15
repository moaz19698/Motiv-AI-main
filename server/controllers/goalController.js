const asyncHandler = require('express-async-handler');
const Goal = require('../models/Goal');

// @desc    الحصول على جميع الأهداف
// @route   GET /api/goals
// @access  Private
const getGoals = asyncHandler(async (req, res) => {
  const goals = await Goal.find({ user: req.user._id });
  res.json(goals);
});

// @desc    الحصول على هدف واحد
// @route   GET /api/goals/:id
// @access  Private
const getGoalById = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (goal && goal.user.toString() === req.user._id.toString()) {
    res.json(goal);
  } else {
    res.status(404);
    throw new Error('الهدف غير موجود');
  }
});

// @desc    إنشاء هدف جديد
// @route   POST /api/goals
// @access  Private
const createGoal = asyncHandler(async (req, res) => {
  const { title, description, deadline, startDate, steps, aiSuggestion } = req.body;

  const goal = await Goal.create({
    title,
    description,
    deadline,
    startDate,
    steps: steps || [],
    aiSuggestion,
    user: req.user._id,
  });

  if (goal) {
    res.status(201).json(goal);
  } else {
    res.status(400);
    throw new Error('بيانات الهدف غير صالحة');
  }
});

// @desc    تحديث هدف
// @route   PUT /api/goals/:id
// @access  Private
const updateGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (goal && goal.user.toString() === req.user._id.toString()) {
    goal.title = req.body.title || goal.title;
    goal.description = req.body.description || goal.description;
    goal.progress = req.body.progress !== undefined ? req.body.progress : goal.progress;
    goal.deadline = req.body.deadline || goal.deadline;
    goal.startDate = req.body.startDate || goal.startDate;
    goal.steps = req.body.steps !== undefined ? req.body.steps : goal.steps;
    goal.aiSuggestion = req.body.aiSuggestion || goal.aiSuggestion;

    const updatedGoal = await goal.save();
    res.json(updatedGoal);
  } else {
    res.status(404);
    throw new Error('الهدف غير موجود');
  }
});

// @desc    حذف هدف
// @route   DELETE /api/goals/:id
// @access  Private
const deleteGoal = asyncHandler(async (req, res) => {
  const goal = await Goal.findById(req.params.id);

  if (goal && goal.user.toString() === req.user._id.toString()) {
    await goal.deleteOne();
    res.json({ message: 'تم حذف الهدف' });
  } else {
    res.status(404);
    throw new Error('الهدف غير موجود');
  }
});

module.exports = {
  getGoals,
  getGoalById,
  createGoal,
  updateGoal,
  deleteGoal,
};