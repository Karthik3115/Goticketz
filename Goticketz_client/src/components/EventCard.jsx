import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event, isAdmin, onDelete }) => {
    return (
        <div className="event-card">
            <div className="event-image" style={{ backgroundImage: `url(${event.image || 'https://via.placeholder.com/300'})` }}>
            </div>
            <div className="event-details">
                <h3>{event.title}</h3>
                <p className="event-date">{new Date(event.date).toLocaleDateString()}</p>
                <p className="event-location">{event.location}</p>
                <p className="event-price">Rs. {event.price}</p>
                <Link to={`/event/${event._id}`} className="btn-view">View Details</Link>
                {isAdmin && (
                    <button onClick={() => onDelete(event._id)} className="btn-delete" style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}>Delete</button>
                )}
            </div>
        </div>
    );
};

export default EventCard;
