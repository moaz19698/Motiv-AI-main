const express = require('express');
const {
  getMoods,
  getMoodById,
  createMood,
  updateMood,
  deleteMood,
  getMoodStats,
} = require('../controllers/moodController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getMoods).post(protect, createMood);
router.route('/stats').get(protect, getMoodStats);
router
  .route('/:id')
  .get(protect, getMoodById)
  .put(protect, updateMood)
  .delete(protect, deleteMood);

module.exports = router;