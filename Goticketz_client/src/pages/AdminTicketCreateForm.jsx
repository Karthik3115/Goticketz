import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import '../components/AdminStyles.css';

const AdminTicketCreateForm = () => {
    const [formData, setFormData] = useState({
        userId: '',
        eventId: '',
        status: 'booked',
        seatCount: 1,
        seatNumbers: ''
    });
    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUsersAndEvents();
    }, []);

    const fetchUsersAndEvents = async () => {
        try {
            const [usersRes, eventsRes] = await Promise.all([
                api.get('/admin/users'),
                api.get('/admin/events')
            ]);
            setUsers(usersRes.data);
            setEvents(eventsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const ticketData = {
                ...formData,
                seatNumbers: formData.seatNumbers.split(',').map(s => s.trim())
            };
            await api.post('/admin/tickets', ticketData);
            navigate('/admin');
        } catch (error) {
            console.error('Error creating ticket:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="admin-event-form">
            <h2>Create Ticket</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>User:</label>
                    <select
                        name="userId"
                        value={formData.userId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select User</option>
                        {users.map(user => (
                            <option key={user._id} value={user._id}>
                                {user.name} ({user.email})
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label>Event:</label>
                    <select
                        name="eventId"
                        value={formData.eventId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Event</option>
                        {events.map(event => (
                            <option key={event._id} value={event._id}>
                                {event.title}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label>Status:</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                    >
                        <option value="booked">Booked</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
                <div>
                    <label>Seat Count:</label>
                    <input
                        type="number"
                        name="seatCount"
                        value={formData.seatCount}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Seat Numbers (comma separated):</label>
                    <input
                        type="text"
                        name="seatNumbers"
                        value={formData.seatNumbers}
                        onChange={handleChange}
                        placeholder="A1, A2, A3"
                    />
                </div>
                <button type="submit">Create Ticket</button>
                <button type="button" onClick={() => navigate('/admin')}>Cancel</button>
            </form>
        </div>
    );
};

export default AdminTicketCreateForm;