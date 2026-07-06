import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './Db/db.js';

dotenv.config();

const app = express();
app.set('trust proxy', 1);

// Middleware
app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
    'http://localhost:5173',
    'https://goticketz-client-caex-bory1iwqp-karthiks-projects-d2dfd06d.vercel.app',
    'https://goticketz-client-52zci287i-karthiks-projects-d2dfd06d.vercel.app'
];

// ✅ CORS config
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

const PORT = process.env.PORT || 5000;

// Database Connection
connectDB();

// Routes
import authRoutes from './Routes/authRoutes.js';
import eventRoutes from './Routes/eventRoutes.js';
import ticketRoutes from './Routes/ticketRoutes.js';
import adminRoutes from './Routes/adminRoutes.js';

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
