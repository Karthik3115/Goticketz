import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User, Event } from './Model/model.js';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Event.deleteMany({});
        console.log('Cleared existing data');

        // Seed Admin User
        const adminPassword = await bcrypt.hash('admin123', 10);
        const admin = await User.create({
            name: 'Admin',
            email: 'admin@goticketz.com',
            password: adminPassword,
            role: 'admin'
        });
        console.log('Admin user created');

        // Helper function for seat layout
        const generateSeats = (total) => {
            const seats = [];
            const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
            for (let i = 0; i < total; i++) {
                const rowIndex = Math.floor(i / 20);
                const seatNum = i % 20 + 1;
                seats.push({
                    seatNumber: `${labels[rowIndex]}${seatNum}`,
                    status: 'available'
                });
            }
            return seats;
        };

        // Seed Movies
        const events = [
            {
                title: 'Kaantha',
                description: 'A dark, intense thriller set in the rain-drenched streets of a mysterious city. The past casts a long shadow in this neo-noir masterpiece.',
                date: new Date('2025-12-25'),
                location: 'KG Cinemas, Coimbatore',
                price: 500,
                image: '/src/assets/kaantha.png',
                category: 'Movie',
                seats: 200,
                availableSeats: 200,
                seatLayout: generateSeats(200),
                createdBy: admin._id
            },
            {
                title: 'Bison',
                description: 'An action-packed survival drama featuring a legendary hunter in the deep forests.',
                date: new Date('2025-12-26'),
                location: 'Ganga Yamuna Kaveri, Coimbatore',
                price: 350,
                image: '/src/assets/bison.jpg',
                category: 'Movie',
                seats: 200,
                availableSeats: 200,
                seatLayout: generateSeats(200),
                createdBy: admin._id
            },
            {
                title: 'Dhurandhar',
                description: 'A political thriller exploring the corridors of power and ancient secrets.',
                date: new Date('2025-12-27'),
                location: 'The Cinema - Brookefields, Coimbatore',
                price: 450,
                image: '/src/assets/Dhurandhar.jpg',
                category: 'Movie',
                seats: 200,
                availableSeats: 200,
                seatLayout: generateSeats(200),
                createdBy: admin._id
            },
            {
                title: 'Stephen',
                description: 'A psychological character study of a man confronting his inner demons.',
                date: new Date('2025-12-28'),
                location: 'Sree Sakthi Cinemas, Coimbatore',
                price: 400,
                image: '/src/assets/stephen.jpg',
                category: 'Movie',
                seats: 200,
                availableSeats: 200,
                seatLayout: generateSeats(200),
                createdBy: admin._id
            },
            {
                title: 'Dude',
                description: 'A light-hearted comedy about friendship and unexpected adventures in the city.',
                date: new Date('2025-12-29'),
                location: 'Karpagam Cinemas, Coimbatore',
                price: 300,
                image: '/src/assets/Dude.jpeg',
                category: 'Movie',
                seats: 200,
                availableSeats: 200,
                seatLayout: generateSeats(200),
                createdBy: admin._id
            },
            {
                title: 'Dairy',
                description: 'A nostalgic and heartfelt story about a rustic countryside life and the simple joys of a bygone era.',
                date: new Date('2025-12-30'),
                location: 'Fun Republic Mall (PVR), Coimbatore',
                price: 450,
                image: '/src/assets/dairy.png',
                category: 'Movie',
                seats: 200,
                availableSeats: 200,
                seatLayout: generateSeats(200),
                createdBy: admin._id
            }
        ];

        await Event.insertMany(events);
        console.log('Events seeded successfully');

        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedData();
