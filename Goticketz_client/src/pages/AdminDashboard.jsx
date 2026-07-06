import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import '../components/AdminStyles.css';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const [tickets, setTickets] = useState([]);
    const [activeTab, setActiveTab] = useState('users');
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [usersRes, eventsRes, ticketsRes] = await Promise.all([
                api.get('/admin/users'),
                api.get('/admin/events'),
                api.get('/admin/tickets')
            ]);
            setUsers(usersRes.data);
            setEvents(eventsRes.data);
            setTickets(ticketsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const deleteUser = async (id) => {
        try {
            await api.delete(`/admin/users/${id}`);
            setUsers(users.filter(user => user._id !== id));
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    };

    const deleteEvent = async (id) => {
        try {
            await api.delete(`/admin/events/${id}`);
            setEvents(events.filter(event => event._id !== id));
        } catch (error) {
            console.error('Error deleting event:', error);
        }
    };

    const deleteTicket = async (id) => {
        try {
            await api.delete(`/admin/tickets/${id}`);
            setTickets(tickets.filter(ticket => ticket._id !== id));
        } catch (error) {
            console.error('Error deleting ticket:', error);
        }
    };

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            
            <div className="tabs">
                <button 
                    className={activeTab === 'users' ? 'active' : ''}
                    onClick={() => setActiveTab('users')}
                >
                    Users
                </button>
                <button 
                    className={activeTab === 'events' ? 'active' : ''}
                    onClick={() => setActiveTab('events')}
                >
                    Events
                </button>
                <button 
                    className={activeTab === 'tickets' ? 'active' : ''}
                    onClick={() => setActiveTab('tickets')}
                >
                    Tickets
                </button>
            </div>

            {activeTab === 'users' && (
                <div className="users-section">
                    <h2>Manage Users</h2>
                    <button onClick={() => navigate('/admin/create-user')}>Create User</button>
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.role}</td>
                                    <td>
                                        <button onClick={() => navigate(`/admin/edit-user/${user._id}`)}>Edit</button>
                                        <button onClick={() => deleteUser(user._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'events' && (
                <div className="events-section">
                    <h2>Manage Events</h2>
                    <button onClick={() => navigate('/admin/create-event')}>Create Event</button>
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Date</th>
                                <th>Location</th>
                                <th>Price</th>
                                <th>Available Seats</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map(event => (
                                <tr key={event._id}>
                                    <td>{event.title}</td>
                                    <td>{new Date(event.date).toLocaleDateString()}</td>
                                    <td>{event.location}</td>
                                    <td>${event.price}</td>
                                    <td>{event.availableSeats}</td>
                                    <td>
                                        <button onClick={() => navigate(`/admin/edit-event/${event._id}`)}>Edit</button>
                                        <button onClick={() => deleteEvent(event._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'tickets' && (
                <div className="tickets-section">
                    <h2>Manage Tickets</h2>
                    <button onClick={() => navigate('/admin/create-ticket')}>Create Ticket</button>
                    <table>
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Event</th>
                                <th>Seat Count</th>
                                <th>Seat Numbers</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tickets.map(ticket => (
                                <tr key={ticket._id}>
                                    <td>{ticket.userId?.name}</td>
                                    <td>{ticket.eventId?.title}</td>
                                    <td>{ticket.seatCount}</td>
                                    <td>{ticket.seatNumbers?.join(', ')}</td>
                                    <td>{ticket.status}</td>
                                    <td>
                                        <button onClick={() => navigate(`/admin/edit-ticket/${ticket._id}`)}>Edit</button>
                                        <button onClick={() => deleteTicket(ticket._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;