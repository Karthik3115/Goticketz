import express from 'express';
import { bookTicket, getUserTickets, cancelTicket } from '../Controller/ticketController.js';
import { verifyToken } from '../Middleware/authMiddleware.js';

const router = express.Router();

router.post('/book', verifyToken, bookTicket);
router.get('/my-tickets', verifyToken, getUserTickets);
router.post('/cancel/:id', verifyToken, cancelTicket);

export default router;
