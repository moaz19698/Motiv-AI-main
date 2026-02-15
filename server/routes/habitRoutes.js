const express = require('express');
const {
  getHabits,
  getHabitById,
  createHabit,
  updateHabit,
  completeHabit,
  deleteHabit,
} = require('../controllers/habitController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getHabits).post(protect, createHabit);
router
  .route('/:id')
  .get(protect, getHabitById)
  .put(protect, updateHabit)
  .delete(protect, deleteHabit);
router.route('/:id/complete').post(protect, completeHabit);

module.exports = router;