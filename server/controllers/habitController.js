const asyncHandler = require('express-async-handler');
const Habit = require('../models/Habit');

// @desc    الحصول على جميع العادات
// @route   GET /api/habits
// @access  Private
const getHabits = asyncHandler(async (req, res) => {
  const habits = await Habit.find({ user: req.user._id });
  res.json(habits);
});

// @desc    الحصول على عادة واحدة
// @route   GET /api/habits/:id
// @access  Private
const getHabitById = asyncHandler(async (req, res) => {
  const habit = await Habit.findById(req.params.id);

  if (habit && habit.user.toString() === req.user._id.toString()) {
    res.json(habit);
  } else {
    res.status(404);
    throw new Error('العادة غير موجودة');
  }
});

// @desc    إنشاء عادة جديدة
// @route   POST /api/habits
// @access  Private
const createHabit = asyncHandler(async (req, res) => {
  const { title, description, frequency, targetDays, reminderTime } = req.body;

  const habit = await Habit.create({
    title,
    description,
    frequency,
    targetDays,
    reminderTime,
    user: req.user._id,
  });

  if (habit) {
    res.status(201).json(habit);
  } else {
    res.status(400);
    throw new Error('بيانات العادة غير صالحة');
  }
});

// @desc    تحديث عادة
// @route   PUT /api/habits/:id
// @access  Private
const updateHabit = asyncHandler(async (req, res) => {
  const habit = await Habit.findById(req.params.id);

  if (habit && habit.user.toString() === req.user._id.toString()) {
    habit.title = req.body.title || habit.title;
    habit.description = req.body.description || habit.description;
    habit.frequency = req.body.frequency || habit.frequency;
    habit.targetDays = req.body.targetDays || habit.targetDays;
    habit.streak = req.body.streak !== undefined ? req.body.streak : habit.streak;
    habit.reminderTime = req.body.reminderTime || habit.reminderTime;

    const updatedHabit = await habit.save();
    res.json(updatedHabit);
  } else {
    res.status(404);
    throw new Error('العادة غير موجودة');
  }
});

// @desc    تسجيل إكمال عادة
// @route   POST /api/habits/:id/complete
// @access  Private
const completeHabit = asyncHandler(async (req, res) => {
  const habit = await Habit.findById(req.params.id);

  if (habit && habit.user.toString() === req.user._id.toString()) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // التحقق مما إذا كانت العادة قد تم إكمالها بالفعل اليوم
    const alreadyCompletedToday = habit.completedDates.some(date => {
      const completedDate = new Date(date);
      completedDate.setHours(0, 0, 0, 0);
      return completedDate.getTime() === today.getTime();
    });

    if (!alreadyCompletedToday) {
      habit.completedDates.push(today);
      habit.streak += 1;
      const updatedHabit = await habit.save();
      res.json(updatedHabit);
    } else {
      res.status(400);
      throw new Error('تم إكمال العادة بالفعل اليوم');
    }
  } else {
    res.status(404);
    throw new Error('العادة غير موجودة');
  }
});

// @desc    حذف عادة
// @route   DELETE /api/habits/:id
// @access  Private
const deleteHabit = asyncHandler(async (req, res) => {
  const habit = await Habit.findById(req.params.id);

  if (habit && habit.user.toString() === req.user._id.toString()) {
    await habit.deleteOne();
    res.json({ message: 'تم حذف العادة' });
  } else {
    res.status(404);
    throw new Error('العادة غير موجودة');
  }
});

module.exports = {
  getHabits,
  getHabitById,
  createHabit,
  updateHabit,
  completeHabit,
  deleteHabit,
};