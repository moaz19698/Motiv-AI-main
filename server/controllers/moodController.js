const asyncHandler = require('express-async-handler');
const Mood = require('../models/Mood');

// @desc    الحصول على جميع سجلات المزاج
// @route   GET /api/moods
// @access  Private
const getMoods = asyncHandler(async (req, res) => {
  const moods = await Mood.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(moods);
});

// @desc    الحصول على سجل مزاج واحد
// @route   GET /api/moods/:id
// @access  Private
const getMoodById = asyncHandler(async (req, res) => {
  const mood = await Mood.findById(req.params.id);

  if (mood && mood.user.toString() === req.user._id.toString()) {
    res.json(mood);
  } else {
    res.status(404);
    throw new Error('سجل المزاج غير موجود');
  }
});

// @desc    إنشاء سجل مزاج جديد
// @route   POST /api/moods
// @access  Private
const createMood = asyncHandler(async (req, res) => {
  const { rating, productivity, notes, factors } = req.body;

  const mood = await Mood.create({
    rating,
    productivity,
    notes,
    factors,
    user: req.user._id,
  });

  if (mood) {
    res.status(201).json(mood);
  } else {
    res.status(400);
    throw new Error('بيانات المزاج غير صالحة');
  }
});

// @desc    تحديث سجل مزاج
// @route   PUT /api/moods/:id
// @access  Private
const updateMood = asyncHandler(async (req, res) => {
  const mood = await Mood.findById(req.params.id);

  if (mood && mood.user.toString() === req.user._id.toString()) {
    mood.rating = req.body.rating !== undefined ? req.body.rating : mood.rating;
    mood.productivity = req.body.productivity !== undefined ? req.body.productivity : mood.productivity;
    mood.notes = req.body.notes || mood.notes;
    mood.factors = req.body.factors || mood.factors;

    const updatedMood = await mood.save();
    res.json(updatedMood);
  } else {
    res.status(404);
    throw new Error('سجل المزاج غير موجود');
  }
});

// @desc    حذف سجل مزاج
// @route   DELETE /api/moods/:id
// @access  Private
const deleteMood = asyncHandler(async (req, res) => {
  const mood = await Mood.findById(req.params.id);

  if (mood && mood.user.toString() === req.user._id.toString()) {
    await mood.deleteOne();
    res.json({ message: 'تم حذف سجل المزاج' });
  } else {
    res.status(404);
    throw new Error('سجل المزاج غير موجود');
  }
});

// @desc    الحصول على إحصائيات المزاج
// @route   GET /api/moods/stats
// @access  Private
const getMoodStats = asyncHandler(async (req, res) => {
  // الحصول على متوسط المزاج للأسبوع الماضي
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

  const weeklyMoods = await Mood.find({
    user: req.user._id,
    createdAt: { $gte: oneWeekAgo },
  });

  // حساب متوسط المزاج والإنتاجية
  let avgMood = 0;
  let avgProductivity = 0;

  if (weeklyMoods.length > 0) {
    avgMood = weeklyMoods.reduce((sum, mood) => sum + mood.rating, 0) / weeklyMoods.length;
    avgProductivity = weeklyMoods.reduce((sum, mood) => sum + mood.productivity, 0) / weeklyMoods.length;
  }

  // الحصول على العوامل الأكثر تأثيرًا
  const factorCounts = {};
  weeklyMoods.forEach(mood => {
    mood.factors.forEach(factor => {
      factorCounts[factor] = (factorCounts[factor] || 0) + 1;
    });
  });

  // ترتيب العوامل حسب التكرار
  const topFactors = Object.entries(factorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([factor]) => factor);

  res.json({
    avgMood: parseFloat(avgMood.toFixed(1)),
    avgProductivity: parseFloat(avgProductivity.toFixed(1)),
    topFactors,
    totalEntries: weeklyMoods.length,
  });
});

module.exports = {
  getMoods,
  getMoodById,
  createMood,
  updateMood,
  deleteMood,
  getMoodStats,
};