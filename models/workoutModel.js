const mongoose = require('mongoose')

const Schema = mongoose.Schema

const workoutSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  reps: {
    type: Number,
    required: true
  },
  load: {
    type: Number,
    required: true
  },
    difficulty: {
    type: String,
    required: true,
    enum: ['easy', 'medium', 'hard'],  
    default: 'medium'                  
  },
  category: {
        type: String,
        enum: ['yoga', 'cardio', 'strength', 'pilates', 'cross-fit']
    }
}, { timestamps: true })

module.exports = mongoose.model('Workout', workoutSchema)