import { Event } from '../Model/model.js';

// Helper function to generate seat layout
const generateSeatLayout = (totalSeats) => {
    const seats = [];
    const rowLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'];
    const seatsPerRow = 20;
    const rows = Math.ceil(totalSeats / seatsPerRow);

    for (let r = 0; r < rows; r++) {
        const seatsInThisRow = Math.min(seatsPerRow, totalSeats - (r * seatsPerRow));
        for (let c = 1; c <= seatsInThisRow; c++) {
            seats.push({
                seatNumber: `${rowLabels[r]}${c}`,
                status: 'available'
            });
        }
    }
    return seats;
};

export const createEvent = async (req, res) => {
    try {
        const { title, description, date, location, price, image, seats, category } = req.body;

        // Validation
        if (!title || !description || !date || !location || !price || !seats) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Auto-generate seat layout if not provided
        const seatLayout = generateSeatLayout(seats);

        const event = new Event({
            title,
            description,
            date,
            location,
            price,
            image,
            category: category || 'Other',
            seats,
            availableSeats: seats,
            seatLayout,
            createdBy: req.user.id
        });

        await event.save();
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: 'Error creating event', error: error.message });
    }
};

export const getEvents = async (req, res) => {
    try {
        const { search } = req.query;
        let query = {};
        if (search) {
            query = {
                $or: [
                    { title: { $regex: search, $options: 'i' } },
                    { location: { $regex: search, $options: 'i' } }
                ]
            };
        }
        const events = await Event.find(query);
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching events', error: error.message });
    }
};

export const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching event', error: error.message });
    }
};

export const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting event', error: error.message });
    }
};

export const updateEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Error updating event', error: error.message });
    }
};

export const addReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        const review = {
            user: req.user.name || 'Anonymous', // Assuming name is in token or fetched
            rating: Number(rating),
            comment,
            createdAt: Date.now()
        };

        event.reviews.push(review);
        await event.save();
        res.status(201).json({ message: 'Review added' });
    } catch (error) {
        res.status(500).json({ message: 'Error adding review', error: error.message });
    }
};

export const getEventStatistics = async (req, res) => {
    try {
        const totalEvents = await Event.countDocuments();
        const totalTickets = await Ticket.countDocuments();
        const upcomingEvents = await Event.countDocuments({ date: { $gte: new Date() } });
        const totalRevenue = await Ticket.aggregate([
            { $lookup: { from: 'events', localField: 'eventId', foreignField: '_id', as: 'event' } },
            { $unwind: '$event' },
            { $group: { _id: null, total: { $sum: { $multiply: ['$seatCount', '$event.price'] } } } }
        ]);

        const revenue = totalRevenue.length > 0 ? totalRevenue[0].total : 0;

        res.json({
            totalEvents,
            totalTickets,
            upcomingEvents,
            totalRevenue: revenue
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching statistics', error: error.message });
    }
};

export const getFilteredEvents = async (req, res) => {
    try {
        const { category, minPrice, maxPrice, date, search } = req.query;
        let query = {};

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { location: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        if (category && category !== 'All') {
            query.category = category;
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        if (date) {
            const startDate = new Date(date);
            const endDate = new Date(date);
            endDate.setDate(endDate.getDate() + 1);
            query.date = { $gte: startDate, $lt: endDate };
        }

        const events = await Event.find(query).sort({ date: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching filtered events', error: error.message });
    }
};
