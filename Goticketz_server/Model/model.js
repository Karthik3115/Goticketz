import mongoose from 'mongoose';

// User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);

// Event Schema
const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String }, // URL or path
    category: { type: String, enum: ['Movie', 'Concert', 'Sports', 'Theater', 'Comedy', 'Other'], default: 'Other' },
    seats: { type: Number, required: true },
    availableSeats: { type: Number, required: true },
    seatLayout: [{
        seatNumber: { type: String, required: true },
        status: { type: String, enum: ['available', 'booked'], default: 'available' }
    }],
    reviews: [{
        user: { type: String, required: true },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String, required: true },
        createdAt: { type: Date, default: Date.now }
    }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export const Event = mongoose.model('Event', eventSchema);

// Ticket Schema
const ticketSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    bookingDate: { type: Date, default: Date.now },
    status: { type: String, enum: ['booked', 'cancelled'], default: 'booked' },
    seatCount: { type: Number, default: 1 },
    seatNumbers: [{ type: String }] // Array of seat numbers e.g. ["A1", "A2"]
}, { timestamps: true });

export const Ticket = mongoose.model('Ticket', ticketSchema);
