const express = require('express');
const router = express.Router();
const {
    scheduleWorkout,
    getSchedules,
    updateScheduleStatus,
    getUserUpcomingSchedules
} = require('../controllers/scheduleController');


router.post('/schedule', scheduleWorkout);
router.get('/', getSchedules);
router.patch('/:id/status', updateScheduleStatus);
router.get('/user/:userId/upcoming', getUserUpcomingSchedules);

module.exports = router;