import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import '../components/AdminStyles.css';

const AdminTicketForm = () => {
    const [formData, setFormData] = useState({
        status: 'booked',
        seatCount: 1,
        seatNumbers: ''
    });
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            fetchTicket();
        }
    }, [id]);

    const fetchTicket = async () => {
        try {
            const response = await api.get(`/admin/tickets/${id}`);
            const ticket = response.data;
            setFormData({
                status: ticket.status,
                seatCount: ticket.seatCount,
                seatNumbers: ticket.seatNumbers?.join(', ') || ''
            });
        } catch (error) {
            console.error('Error fetching ticket:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const updateData = {
                ...formData,
                seatNumbers: formData.seatNumbers.split(',').map(s => s.trim())
            };
            await api.put(`/admin/tickets/${id}`, updateData);
            navigate('/admin');
        } catch (error) {
            console.error('Error updating ticket:', error);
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
            <h2>Edit Ticket</h2>
            <form onSubmit={handleSubmit}>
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
                <button type="submit">Update Ticket</button>
                <button type="button" onClick={() => navigate('/admin')}>Cancel</button>
            </form>
        </div>
    );
};

export default AdminTicketForm;