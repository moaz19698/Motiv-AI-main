const mongoose = require('mongoose');

const StepSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  dueDate: {
    type: Date
  },
  time: {
    type: String
  },
  estimatedTime: {
    type: String
  },
  completed: {
    type: Boolean,
    default: false
  }
});

const GoalSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'الرجاء إدخال عنوان الهدف'],
    trim: true,
    maxlength: [100, 'يجب ألا يتجاوز عنوان الهدف 100 حرف']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'يجب ألا يتجاوز وصف الهدف 500 حرف']
  },
  progress: {
    type: Number,
    min: [0, 'لا يمكن أن يكون التقدم أقل من 0'],
    max: [100, 'لا يمكن أن يكون التقدم أكثر من 100'],
    default: 0
  },
  startDate: {
    type: Date
  },
  deadline: {
    type: Date
  },
  steps: [StepSchema],
  aiSuggestion: {
    type: String
  },
  tasks: [
    {
      type: mongoose.Schema.ObjectId,
      ref: 'Task'
    }
  ],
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

module.exports = mongoose.model('Goal', GoalSchema);