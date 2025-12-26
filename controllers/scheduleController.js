const Schedule = require('../models/scheduleModel');
const User = require('../models/userModel');
const Trainer = require('../models/trainerModel');

// Schedule a workout
const scheduleWorkout = async (req, res) => {
    try {
        const { userId, trainerId, workoutType, scheduledDate, duration, notes } = req.body;
        
        // 1. Check user membership
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        if (user.membershipType === 'basic') {
            return res.status(400).json({ 
                error: 'Basic members cannot schedule workouts with trainers. Upgrade to premium or elite.' 
            });
        }
        
        // 2. Check trainer availability
        const trainer = await Trainer.findById(trainerId);
        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }
        
        if (!trainer.available) {
            return res.status(400).json({ error: 'Trainer is not available' });
        }
        
        // 3. Check if trainer has matching specialization (bonus)
        if (workoutType && !trainer.specialization.includes(workoutType)) {
            return res.status(400).json({ 
                error: `Trainer doesn't specialize in ${workoutType}. Available specializations: ${trainer.specialization.join(', ')}` 
            });
        }
        
        // 4. Check for scheduling conflicts (basic version)
        const existingSchedule = await Schedule.findOne({
            trainer: trainerId,
            scheduledDate: {
                $gte: new Date(scheduledDate),
                $lt: new Date(new Date(scheduledDate).getTime() + (duration || 60) * 60000)
            },
            status: { $ne: 'cancelled' }
        });
        
        if (existingSchedule) {
            return res.status(400).json({ error: 'Trainer is already booked for this time slot' });
        }
        
        // 5. Create schedule
        const schedule = await Schedule.create({
            user: userId,
            trainer: trainerId,
            workoutType,
            scheduledDate,
            duration,
            notes,
            status: 'scheduled'
        });
        
        // Populate references for response
        const populatedSchedule = await Schedule.findById(schedule._id)
            .populate('user', 'name email membershipType')
            .populate('trainer', 'name specialization hourlyRate');
        
        res.status(201).json(populatedSchedule);
        
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all schedules with filters
const getSchedules = async (req, res) => {
    try {
        const { status, userId, trainerId } = req.query;
        const filter = {};
        
        if (status) filter.status = status;
        if (userId) filter.user = userId;
        if (trainerId) filter.trainer = trainerId;
        
        const schedules = await Schedule.find(filter)
            .populate('user', 'name email')
            .populate('trainer', 'name specialization')
            .sort({ scheduledDate: 1 });
        
        res.status(200).json(schedules);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update schedule status
const updateScheduleStatus = async (req, res) => {
    try {
        const { status } = req.body;
        
        const schedule = await Schedule.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate('user trainer');
        
        if (!schedule) {
            return res.status(404).json({ error: 'Schedule not found' });
        }
        res.status(200).json(schedule);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get user's upcoming schedules
const getUserUpcomingSchedules = async (req, res) => {
    try {
        const schedules = await Schedule.find({
            user: req.params.userId,
            scheduledDate: { $gte: new Date() },
            status: 'scheduled'
        })
        .populate('trainer', 'name specialization')
        .sort({ scheduledDate: 1 });
        
        res.status(200).json(schedules);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    scheduleWorkout,
    getSchedules,
    updateScheduleStatus,
    getUserUpcomingSchedules
};