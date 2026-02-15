const mongoose = require('mongoose');

const HabitSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'الرجاء إدخال عنوان العادة'],
    trim: true,
    maxlength: [100, 'يجب ألا يتجاوز عنوان العادة 100 حرف']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'يجب ألا يتجاوز وصف العادة 500 حرف']
  },
  frequency: {
    type: String,
    enum: ['يومي', 'أسبوعي', 'شهري'],
    default: 'يومي'
  },
  targetDays: {
    type: [String],
    enum: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد']
  },
  streak: {
    type: Number,
    default: 0
  },
  completedDates: [
    {
      type: Date
    }
  ],
  reminderTime: {
    type: String
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Habit', HabitSchema);