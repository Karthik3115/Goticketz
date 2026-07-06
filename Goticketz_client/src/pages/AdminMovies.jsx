import { useState, useEffect } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const AdminMovies = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMovies = async () => {
        try {
            const res = await api.get('/events');
            setMovies(res.data);
        } catch (error) {
            console.error('Error fetching movies:', error);
            toast.error('Failed to load movies');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this movie? This action cannot be undone.')) return;
        try {
            await api.delete(`/events/${id}`);
            toast.success('Movie deleted successfully');
            setMovies(movies.filter(movie => movie._id !== id));
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error deleting movie');
        }
    };

    if (loading) return <div className="loading">Loading admin portal...</div>;

    return (
        <div className="admin-container">
            <div className="admin-header">
                <h1>Movie Management</h1>
                <Link to="/create-event" className="btn-primary flex items-center gap-2">
                    <FaPlus /> Add New Movie
                </Link>
            </div>

            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Poster</th>
                            <th>Title</th>
                            <th>Location</th>
                            <th>Date</th>
                            <th>Price</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {movies.map((movie) => (
                            <tr key={movie._id}>
                                <td>
                                    <img src={movie.image} alt={movie.title} className="admin-table-img" />
                                </td>
                                <td><strong>{movie.title}</strong></td>
                                <td>{movie.location}</td>
                                <td>{new Date(movie.date).toLocaleDateString()}</td>
                                <td>₹{movie.price}</td>
                                <td>
                                    <div className="admin-actions">
                                        <Link
                                            to={`/admin/edit-event/${movie._id}`}
                                            className="btn-edit"
                                            title="Edit Movie"
                                        >
                                            <FaEdit />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(movie._id)}
                                            className="btn-delete"
                                            title="Delete Movie"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminMovies;
