import express from 'express';
import bcrypt from 'bcryptjs';
import { verifyToken, isAdmin } from '../Middleware/authMiddleware.js';
import { User, Event, Ticket } from '../Model/model.js';

const router = express.Router();

// Get all users
router.get('/users', verifyToken, isAdmin, async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create user
router.post('/users', verifyToken, isAdmin, async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashedPassword, role });
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get single user
router.get('/users/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update user
router.put('/users/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const { name, email, role } = req.body;
        const user = await User.findByIdAndUpdate(
            req.params.id, 
            { name, email, role }, 
            { new: true }
        ).select('-password');
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete user
router.delete('/users/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all events
router.get('/events', verifyToken, isAdmin, async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create event
router.post('/events', verifyToken, isAdmin, async (req, res) => {
    try {
        const event = new Event(req.body);
        await event.save();
        res.status(201).json(event);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update event
router.put('/events/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(event);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete event
router.delete('/events/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all tickets
router.get('/tickets', verifyToken, isAdmin, async (req, res) => {
    try {
        const tickets = await Ticket.find().populate('userId', 'name email').populate('eventId', 'title');
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create ticket
router.post('/tickets', verifyToken, isAdmin, async (req, res) => {
    try {
        const ticket = new Ticket(req.body);
        await ticket.save();
        res.status(201).json(ticket);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get single ticket
router.get('/tickets/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id).populate('userId', 'name email').populate('eventId', 'title');
        res.json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update ticket
router.put('/tickets/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(ticket);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete ticket
router.delete('/tickets/:id', verifyToken, isAdmin, async (req, res) => {
    try {
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({ message: 'Ticket deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;