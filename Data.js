require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/userModel');
const Trainer = require('./models/trainerModel');
const Workout = require('./models/workoutModel');

const Data = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

  
        await User.deleteMany({});
        await Trainer.deleteMany({});
        await Workout.deleteMany({});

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

        console.log('Sample data inserted successfully!');
        console.log(`Users created: ${users.length}`);
        console.log(`Trainers created: ${trainers.length}`);
        console.log(`Workouts created: ${workouts.length}`);

        mongoose.disconnect();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

Data();