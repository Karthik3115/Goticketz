import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';
import AdminMovies from './pages/AdminMovies';
import AdminDashboard from './pages/AdminDashboard';
import AdminEventForm from './pages/AdminEventForm';
import AdminUserForm from './pages/AdminUserForm';
import AdminTicketForm from './pages/AdminTicketForm';
import AdminTicketCreateForm from './pages/AdminTicketCreateForm';
import Payment from './pages/Payment';

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/event/:id" element={<EventDetails />} />
                <Route path="/create-event" element={<CreateEvent />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/create-event" element={<AdminEventForm />} />
                <Route path="/admin/edit-event/:id" element={<AdminEventForm />} />
                <Route path="/admin/create-user" element={<AdminUserForm />} />
                <Route path="/admin/edit-user/:id" element={<AdminUserForm />} />
                <Route path="/admin/create-ticket" element={<AdminTicketCreateForm />} />
                <Route path="/admin/edit-ticket/:id" element={<AdminTicketForm />} />
                <Route path="/admin/movies" element={<AdminMovies />} />
                <Route path="/payment" element={<Payment />} />
            </Routes>
            <ToastContainer position="bottom-right" />
        </div>
    );
}

export default App;
