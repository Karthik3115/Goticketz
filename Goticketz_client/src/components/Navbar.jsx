import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">Goticketz</Link>
            </div>
            <div className="navbar-links">
                <Link to="/">Events</Link>
                {user ? (
                    <>
                        {user.role === 'admin' && <Link to="/admin">Admin Dashboard</Link>}
                        <Link to="/dashboard">Dashboard</Link>
                        <span className="user-name">Welcome, {user.name}</span>
                        <button onClick={handleLogout} className="btn-logout">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
