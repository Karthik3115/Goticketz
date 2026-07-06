import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HeroCarousel = ({ events }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-slide every 5 seconds
    useEffect(() => {
        if (events.length === 0) return;

        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % events.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [events.length]);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % events.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + events.length) % events.length);
    };

    if (events.length === 0) return null;

    const currentEvent = events[currentSlide];

    return (
        <div className="hero-carousel">
            <div
                className="hero-slide"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${currentEvent.image || 'https://images.unsplash.com/photo-1489599735734-79b4d4c4b5c?w=1200&h=600&fit=crop'})`
                }}
            >
                <div className="hero-content">
                    <h1 className="hero-title">{currentEvent.title}</h1>
                    <p className="hero-description">{currentEvent.description.substring(0, 150)}...</p>
                    <div className="hero-details">
                        <span className="hero-date">{new Date(currentEvent.date).toLocaleDateString()}</span>
                        <span className="hero-location">{currentEvent.location}</span>
                        <span className="hero-price">Rs. {currentEvent.price}</span>
                    </div>
                    <Link to={`/event/${currentEvent._id}`} className="hero-btn">Book Now</Link>
                </div>

                <div className="carousel-controls">
                    <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
                    <button className="carousel-btn next" onClick={nextSlide}>›</button>
                </div>

                <div className="carousel-indicators">
                    {events.map((_, index) => (
                        <button
                            key={index}
                            className={`indicator ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HeroCarousel;
