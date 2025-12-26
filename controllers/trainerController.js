const Trainer = require('../models/trainerModel');

// Create new trainer
const createTrainer = async (req, res) => {
    try {
        const trainer = await Trainer.create(req.body);
        res.status(201).json(trainer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all trainers with filters
const getTrainers = async (req, res) => {
    try {
        const { specialization, available } = req.query;
        const filter = {};
        
        if (specialization) filter.specialization = specialization;
        if (available !== undefined) filter.available = available === 'true';
        
        const trainers = await Trainer.find(filter).sort({ experienceYears: -1 });
        res.status(200).json(trainers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get single trainer
const getTrainer = async (req, res) => {
    try {
        const trainer = await Trainer.findById(req.params.id);
        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }
        res.status(200).json(trainer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update trainer
const updateTrainer = async (req, res) => {
    try {
        const trainer = await Trainer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        
        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }
        res.status(200).json(trainer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete trainer
const deleteTrainer = async (req, res) => {
    try {
        const trainer = await Trainer.findByIdAndDelete(req.params.id);
        
        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }
        res.status(200).json({ message: 'Trainer deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createTrainer,
    getTrainers,
    getTrainer,
    updateTrainer,
    deleteTrainer
};