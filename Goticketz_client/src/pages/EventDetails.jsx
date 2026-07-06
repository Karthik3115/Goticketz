import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import SeatMap from '../components/SeatMap';

const EventDetails = () => {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await api.get(`/events/${id}`);
                setEvent(res.data);
            } catch (error) {
                console.error('Error fetching event:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleSeatToggle = (seatNum) => {
        if (selectedSeats.includes(seatNum)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seatNum));
        } else {
            setSelectedSeats([...selectedSeats, seatNum]);
        }
    };

    const handleBook = async () => {
        if (!user) {
            toast.info('Please login to book tickets');
            navigate('/login');
            return;
        }

        if (selectedSeats.length === 0) {
            toast.error('Please select at least one seat');
            return;
        }

        // Navigate to payment page with booking details
        navigate('/payment', {
            state: {
                eventId: id,
                eventTitle: event.title,
                eventDate: event.date,
                eventLocation: event.location,
                selectedSeats,
                totalAmount: event.price * selectedSeats.length
            }
        });
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;
        try {
            await api.delete(`/events/${id}`);
            toast.success('Event deleted successfully');
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error deleting event');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!event) return <div>Event not found</div>;

    return (
        <div className="event-details-page">
            <div className="event-image-large" style={{ backgroundImage: `url(${event.image || 'https://via.placeholder.com/800x400'})` }}></div>
            <div className="details-content">
                <h1>{event.title}</h1>
                <p className="date-loc">{new Date(event.date).toLocaleDateString()} | {event.location}</p>
                <p className="price">Rs. {event.price} / ticket</p>
                <p>{event.description}</p>

                {user?.role === 'admin' && (
                    <button onClick={handleDelete} className="btn-delete" style={{ marginBottom: '20px', backgroundColor: 'red', color: 'white' }}>Delete Event</button>
                )}

                <div className="booking-section">
                    <p>Available Seats: {event.availableSeats}</p>

                    {event.seatLayout && event.seatLayout.length > 0 ? (
                        <SeatMap
                            seats={event.seatLayout}
                            selectedSeats={selectedSeats}
                            onToggle={handleSeatToggle}
                        />
                    ) : (
                        <p>Seat map not available for this event.</p>
                    )}

                    <div style={{ marginTop: '20px', fontSize: '1.2rem' }}>
                        Total Price: Rs. {event.price * selectedSeats.length} ({selectedSeats.length} seats)
                    </div>

                    <button className="btn-primary" onClick={handleBook} style={{ marginTop: '20px' }}>
                        Book Now
                    </button>
                </div>

                <div className="reviews-section" style={{ marginTop: '40px', background: '#333', padding: '20px', borderRadius: '8px' }}>
                    <h2>Reviews & Ratings</h2>
                    {event.reviews && event.reviews.length > 0 ? (
                        event.reviews.map((review, index) => (
                            <div key={index} style={{ borderBottom: '1px solid #444', padding: '10px 0' }}>
                                <p><strong>{review.user}</strong> - {review.rating} ⭐</p>
                                <p>{review.comment}</p>
                            </div>
                        ))
                    ) : (
                        <p>No reviews yet. Be the first!</p>
                    )}

                    {user && (
                        <form onSubmit={async (e) => {
                            e.preventDefault();
                            const rating = e.target.rating.value;
                            const comment = e.target.comment.value;
                            try {
                                await api.post(`/events/${id}/reviews`, { rating, comment });
                                toast.success('Review added!');
                                // Refresh event
                                const res = await api.get(`/events/${id}`);
                                setEvent(res.data);
                                e.target.reset();
                            } catch (error) {
                                toast.error('Error adding review');
                            }
                        }} style={{ marginTop: '20px' }}>
                            <h3>Add Your Review</h3>
                            <select name="rating" style={{ padding: '8px', marginRight: '10px', background: '#222', color: 'white', border: '1px solid #555' }}>
                                <option value="5">5 Stars</option>
                                <option value="4">4 Stars</option>
                                <option value="3">3 Stars</option>
                                <option value="2">2 Stars</option>
                                <option value="1">1 Star</option>
                            </select>
                            <input name="comment" placeholder="Write a comment..." required style={{ width: '60%', padding: '8px', marginRight: '10px', background: '#222', color: 'white', border: '1px solid #555' }} />
                            <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Submit</button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EventDetails;

