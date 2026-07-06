import express from 'express';
import { createEvent, getEvents, getEventById, deleteEvent, updateEvent, addReview } from '../Controller/eventController.js';
import { verifyAdmin, verifyToken } from '../Middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/', verifyAdmin, createEvent);
router.delete('/:id', verifyAdmin, deleteEvent);
router.put('/:id', verifyAdmin, updateEvent);
router.post('/:id/reviews', verifyToken, addReview);

export default router;
