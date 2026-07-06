import { useState, useEffect } from 'react';
import api from '../api';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const CreateEvent = () => {
    const { id } = useParams();
    const isEditMode = !!id;
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        price: '',
        image: '',
        seats: ''
    });
    const navigate = useNavigate();

    useEffect(() => {
        if (isEditMode) {
            const fetchEvent = async () => {
                try {
                    const res = await api.get(`/events/${id}`);
                    const event = res.data;
                    // Format date for input[type="date"]
                    const formattedDate = event.date ? new Date(event.date).toISOString().split('T')[0] : '';
                    setFormData({
                        title: event.title,
                        description: event.description,
                        date: formattedDate,
                        location: event.location,
                        price: event.price,
                        image: event.image,
                        seats: event.seats
                    });
                } catch (error) {
                    toast.error('Failed to fetch event data');
                }
            };
            fetchEvent();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditMode) {
                await api.put(`/events/${id}`, formData);
                toast.success('Movie updated successfully');
            } else {
                await api.post('/events', formData);
                toast.success('Movie created successfully');
            }
            navigate('/admin/movies');
        } catch (error) {
            toast.error(error.response?.data?.message || `Error ${isEditMode ? 'updating' : 'creating'} movie`);
        }
    };

    return (
        <div className="create-event-container">
            <h1>{isEditMode ? 'Edit Movie' : 'Create New Movie'}</h1>
            <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-group">
                    <label>Movie Title</label>
                    <input
                        name="title"
                        value={formData.title}
                        placeholder="Enter movie title"
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        placeholder="Enter movie description"
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Date</label>
                        <input
                            name="date"
                            type="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Location (Theatre, City)</label>
                        <input
                            name="location"
                            value={formData.location}
                            placeholder="e.g. KG Cinemas, Coimbatore"
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Price (₹)</label>
                        <input
                            name="price"
                            type="number"
                            value={formData.price}
                            placeholder="Ticket price"
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Total Seats</label>
                        <input
                            name="seats"
                            type="number"
                            value={formData.seats}
                            placeholder="Total capacity"
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label>Poster Image URL</label>
                    <input
                        name="image"
                        value={formData.image}
                        placeholder="/src/assets/movie_name.png"
                        onChange={handleChange}
                    />
                </div>
                <div className="form-actions">
                    <button type="submit" className="btn-primary">
                        {isEditMode ? 'Update Movie' : 'Create Movie'}
                    </button>
                    <button type="button" onClick={() => navigate('/admin/movies')} className="btn-secondary">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateEvent;
