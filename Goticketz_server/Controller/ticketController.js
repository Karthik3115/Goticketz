import { Ticket, Event } from '../Model/model.js';

export const bookTicket = async (req, res) => {
    try {
        const { eventId, seatNumbers } = req.body;
        const userId = req.user.id;

        // Validate input
        if (!eventId || !seatNumbers || seatNumbers.length === 0) {
            return res.status(400).json({ message: 'Event ID and seat numbers are required' });
        }

        // Find the event
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if seats are available
        const unavailableSeats = [];
        for (const seatNum of seatNumbers) {
            const seat = event.seatLayout.find(s => s.seatNumber === seatNum);
            if (!seat || seat.status === 'booked') {
                unavailableSeats.push(seatNum);
            }
        }

        if (unavailableSeats.length > 0) {
            return res.status(400).json({
                message: `Seats ${unavailableSeats.join(', ')} are not available`
            });
        }

        // Check if enough seats available
        if (event.availableSeats < seatNumbers.length) {
            return res.status(400).json({ message: 'Not enough seats available' });
        }

        // Update seat status in event
        for (const seatNum of seatNumbers) {
            const seat = event.seatLayout.find(s => s.seatNumber === seatNum);
            if (seat) {
                seat.status = 'booked';
            }
        }

        // Update available seats count
        event.availableSeats -= seatNumbers.length;
        await event.save();

        // Create ticket
        const ticket = new Ticket({
            userId,
            eventId,
            seatNumbers,
            seatCount: seatNumbers.length,
            status: 'booked'
        });

        await ticket.save();

        res.status(201).json({
            message: 'Ticket booked successfully',
            ticket
        });
    } catch (error) {
        console.error('Booking error:', error);
        res.status(500).json({ message: 'Error booking ticket', error: error.message });
    }
};

export const getUserTickets = async (req, res) => {
    try {
        const userId = req.user.id;

        const tickets = await Ticket.find({ userId })
            .populate('eventId')
            .sort({ bookingDate: -1 });

        res.json(tickets);
    } catch (error) {
        console.error('Get tickets error:', error);
        res.status(500).json({ message: 'Error fetching tickets', error: error.message });
    }
};

export const cancelTicket = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Find the ticket
        const ticket = await Ticket.findById(id);
        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        // Check if ticket belongs to user
        if (ticket.userId.toString() !== userId) {
            return res.status(403).json({ message: 'Unauthorized to cancel this ticket' });
        }

        // Check if already cancelled
        if (ticket.status === 'cancelled') {
            return res.status(400).json({ message: 'Ticket already cancelled' });
        }

        // Find the event and restore seats
        const event = await Event.findById(ticket.eventId);
        if (event) {
            // Restore seat status
            for (const seatNum of ticket.seatNumbers) {
                const seat = event.seatLayout.find(s => s.seatNumber === seatNum);
                if (seat) {
                    seat.status = 'available';
                }
            }

            // Restore available seats count
            event.availableSeats += ticket.seatCount;
            await event.save();
        }

        // Update ticket status
        ticket.status = 'cancelled';
        await ticket.save();

        res.json({ message: 'Ticket cancelled successfully', ticket });
    } catch (error) {
        console.error('Cancel ticket error:', error);
        res.status(500).json({ message: 'Error cancelling ticket', error: error.message });
    }
};
