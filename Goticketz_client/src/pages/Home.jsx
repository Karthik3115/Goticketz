import { useState, useEffect } from 'react';
import api from '../api';
import EventCard from '../components/EventCard';
import HeroCarousel from '../components/HeroCarousel';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const { user } = useAuth();

    const fetchEvents = async (query = '') => {
        setLoading(true);
        try {
            const res = await api.get(`/events?search=${query}`);
            setEvents(res.data);
        } catch (error) {
            console.error('Error fetching events:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchEvents(search);
    };

    const handleDelete = async (eventId) => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;
        try {
            await api.delete(`/events/${eventId}`);
            toast.success('Event deleted successfully');
            setEvents(events.filter(e => e._id !== eventId));
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error deleting event');
        }
    };

    return (
        <div>
            {!loading && <HeroCarousel events={events.slice(0, 5)} />}

            <div className="home-header">
                <h1>Upcoming Events</h1>
                <form onSubmit={handleSearch} className="search-form" style={{ marginBottom: '20px' }}>
                    <input
                        type="text"
                        placeholder="Search events..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ padding: '8px', marginRight: '10px' }}
                    />
                    <button type="submit" className="btn-primary">Search</button>
                    {search && <button type="button" onClick={() => { setSearch(''); fetchEvents(''); }} style={{ marginLeft: '10px' }}>Clear</button>}
                </form>
            </div>

            {loading ? <div className="loading-spinner"></div> : (
                <div className="event-grid">
                    {events.map((event) => (
                        <EventCard
                            key={event._id}
                            event={event}
                            isAdmin={user?.role === 'admin'}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
