require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/userModel');
const Trainer = require('./models/trainerModel');
const Workout = require('./models/workoutModel');
const Schedule = require('./models/scheduleModel'); // Add this line

const Data = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear all collections
        await User.deleteMany({});
        await Trainer.deleteMany({});
        await Workout.deleteMany({});
        await Schedule.deleteMany({}); // Add this line

        // Insert Users
        const users = await User.insertMany([
            {
                name: "Bob Johnson",
                email: "bob@example.com",
                age: 22,
                membershipType: "basic",
                active: true
            },
            {
                name: "John Doe",
                email: "john@example.com",
                age: 25,
                membershipType: "premium",
                active: true
            },
            {
                name: "Jane Smith",
                email: "jane@example.com",
                age: 30,
                membershipType: "elite",
                active: true
            },
            {
                name: "Alice Brown",
                email: "alice@example.com",
                age: 28,
                membershipType: "premium",
                active: false
            },
            {
                name: "Charlie Wilson",
                email: "charlie@example.com",
                age: 35,
                membershipType: "elite",
                active: true
            }
        ]);

        // Insert Trainers
        const trainers = await Trainer.insertMany([
            {
                name: "Mike Miller",
                email: "mike@example.com",
                specialization: ["strength", "cross-fit"],
                experienceYears: 5,
                hourlyRate: 50,
                available: true,
                certifications: ["NASM", "ACE"]
            },
            {
                name: "Sarah Coach",
                email: "sarah@example.com",
                specialization: ["yoga", "pilates"],
                experienceYears: 3,
                hourlyRate: 40,
                available: true,
                certifications: ["RYT-200"]
            },
            {
                name: "David Goegret",
                email: "david@example.com",
                specialization: ["cardio", "strength"],
                experienceYears: 7,
                hourlyRate: 60,
                available: false,
                certifications: ["ISSA", "NSCA"]
            },
            {
                name: "Emily Smith",
                email: "emily@example.com",
                specialization: ["yoga", "cardio"],
                experienceYears: 4,
                hourlyRate: 45,
                available: true,
                certifications: ["RYT-500"]
            },
            {
                name: "Alex Lee",
                email: "alex@example.com",
                specialization: ["cross-fit", "strength"],
                experienceYears: 6,
                hourlyRate: 55,
                available: true,
                certifications: ["CrossFit L1", "USAW"]
            }
        ]);

        // Insert Workouts
        const workouts = await Workout.insertMany([
            {
                title: "Bench Press",
                reps: 10,
                load: 100,
                difficulty: "medium",
                category: "strength"
            },
            {
                title: "Sun Salutation",
                reps: 5,
                load: 0,
                difficulty: "easy",
                category: "yoga"
            },
            {
                title: "HIIT Circuit",
                reps: 3,
                load: 0,
                difficulty: "hard",
                category: "cardio"
            },
            {
                title: "Deadlift",
                reps: 8,
                load: 150,
                difficulty: "hard",
                category: "strength"
            },
            {
                title: "Pilates Roll Up",
                reps: 12,
                load: 0,
                difficulty: "medium",
                category: "pilates"
            }
        ]);

        // Insert Schedules - NOW ADDING THIS SECTION
        const schedules = await Schedule.insertMany([
            {
                user: users[0]._id, // Bob (basic member - but still can have schedules? This might need checking)
                trainer: trainers[0]._id, // Mike
                workoutType: "strength",
                scheduledDate: new Date(2026, 2, 20, 10, 0), // March 20, 2026, 10:00 AM
                duration: 60,
                status: "scheduled",
                notes: "First strength training session"
            },
            {
                user: users[1]._id, // John (premium)
                trainer: trainers[1]._id, // Sarah
                workoutType: "yoga",
                scheduledDate: new Date(2026, 2, 21, 14, 30), // March 21, 2026, 2:30 PM
                duration: 45,
                status: "scheduled",
                notes: "Yoga for beginners"
            },
            {
                user: users[2]._id, // Jane (elite)
                trainer: trainers[3]._id, // Emily
                workoutType: "cardio",
                scheduledDate: new Date(2026, 2, 22, 9, 0), // March 22, 2026, 9:00 AM
                duration: 30,
                status: "scheduled",
                notes: "Early morning cardio"
            },
            {
                user: users[3]._id, // Alice (premium, inactive)
                trainer: trainers[4]._id, // Alex
                workoutType: "cross-fit",
                scheduledDate: new Date(2026, 2, 18, 16, 0), // March 18, 2026, 4:00 PM (past)
                duration: 60,
                status: "completed",
                notes: "Great session, pushed hard"
            },
            {
                user: users[4]._id, // Charlie (elite)
                trainer: trainers[0]._id, // Mike
                workoutType: "strength",
                scheduledDate: new Date(2026, 2, 23, 11, 0), // March 23, 2026, 11:00 AM
                duration: 60,
                status: "scheduled",
                notes: "Strength training - focus on deadlifts"
            },
            {
                user: users[1]._id, // John (premium)
                trainer: trainers[2]._id, // David (unavailable)
                workoutType: "cardio",
                scheduledDate: new Date(2026, 2, 24, 15, 0), // March 24, 2026, 3:00 PM
                duration: 45,
                status: "cancelled",
                notes: "Cancelled due to trainer unavailability"
            }
        ]);

        console.log('Sample data inserted successfully!');
        console.log(`Users created: ${users.length}`);
        console.log(`Trainers created: ${trainers.length}`);
        console.log(`Workouts created: ${workouts.length}`);
        console.log(`Schedules created: ${schedules.length}`); // Add this line

        mongoose.disconnect();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

Data();