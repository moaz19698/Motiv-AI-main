const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'الرجاء إدخال عنوان المهمة'],
    trim: true,
    maxlength: [100, 'يجب ألا يتجاوز عنوان المهمة 100 حرف']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'يجب ألا يتجاوز وصف المهمة 500 حرف']
  },
  priority: {
    type: String,
    enum: ['عالية', 'متوسطة', 'منخفضة'],
    default: 'متوسطة'
  },
  category: {
    type: String,
    default: 'عامة',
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
  },
  completionNote: {
    type: String,
    trim: true
  },
  tags: [
    {
      type: String,
      trim: true
    }
  ],
  aiSuggestion: {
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

module.exports = mongoose.model('Task', TaskSchema);