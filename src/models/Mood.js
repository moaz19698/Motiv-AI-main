const mongoose = require('mongoose');

const MoodSchema = new mongoose.Schema({
  rating: {
    type: Number,
    required: [true, 'الرجاء تقييم مزاجك'],
    min: [1, 'يجب أن يكون التقييم بين 1 و 10'],
    max: [10, 'يجب أن يكون التقييم بين 1 و 10']
  },
  productivity: {
    type: Number,
    min: [0, 'يجب أن تكون الإنتاجية بين 0 و 100'],
    max: [100, 'يجب أن تكون الإنتاجية بين 0 و 100']
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'يجب ألا تتجاوز الملاحظات 500 حرف']
  },
  factors: [
    {
      type: String,
      enum: ['نوم', 'تغذية', 'تمرين', 'اجتماعي', 'عمل', 'ترفيه', 'أخرى']
    }
  ],
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Mood', MoodSchema);