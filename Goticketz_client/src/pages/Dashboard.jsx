import { useState, useEffect } from 'react';
import api from '../api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { FaCalendarAlt, FaMapMarkerAlt, FaChair, FaDownload, FaTrash } from 'react-icons/fa';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import TicketReceipt from '../components/TicketReceipt';

const Dashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const res = await api.get('/tickets/my-tickets');
                setTickets(res.data);
            } catch (error) {
                console.error('Error fetching tickets:', error);
                toast.error('Failed to fetch tickets');
            } finally {
                setLoading(false);
            }
        };
        fetchTickets();
    }, []);

    const handleCancel = async (ticketId) => {
        if (!window.confirm('Are you sure you want to cancel this ticket?')) return;
        try {
            await api.post(`/tickets/cancel/${ticketId}`, {});
            toast.success('Ticket cancelled successfully');
            setTickets(tickets.map(t => t._id === ticketId ? { ...t, status: 'cancelled' } : t));
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error cancelling ticket');
        }
    };

    const handleDownload = async (ticketId) => {
        const input = document.getElementById(`ticket-receipt-${ticketId}`);
        if (!input) return;

        try {
            input.classList.add('visible-receipt');
            const canvas = await html2canvas(input, {
                scale: 2,
                logging: false,
                useCORS: true
            });
            input.classList.remove('visible-receipt');

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
            pdf.save(`ticket-${ticketId}.pdf`);
            toast.success('Ticket downloaded successfully!');
        } catch (error) {
            console.error('Download error:', error);
            toast.error('Failed to generate PDF');
        }
    };

    if (loading) return <div className="loading">Loading dashboard...</div>;

    return (
        <div className="dashboard-container">
            <h1>My Dashboard</h1>
            <p>Welcome back, <strong>{user?.name}</strong>!</p>

            <section className="my-tickets-section">
                <h2>My Booked Tickets</h2>
                {tickets.length === 0 ? (
                    <div className="empty-state">
                        <p>No tickets booked yet.</p>
                    </div>
                ) : (
                    <div className="ticket-grid">
                        {tickets.map((ticket) => {
                            const event = ticket.eventId || {};
                            return (
                                <div key={ticket._id} className="ticket-card">
                                    <img
                                        src={event.image || 'https://via.placeholder.com/400x200?text=No+Poster'}
                                        alt={event.title}
                                        className="ticket-poster"
                                    />
                                    <div className="ticket-content">
                                        <div className={`ticket-status-badge status-${ticket.status}`}>
                                            {ticket.status}
                                        </div>
                                        <h3 className="ticket-title">{event.title || 'Unknown Event'}</h3>

                                        <div className="ticket-detail">
                                            <FaCalendarAlt />
                                            <span>{event.date ? new Date(event.date).toLocaleDateString() : 'N/A'}</span>
                                        </div>
                                        <div className="ticket-detail">
                                            <FaMapMarkerAlt />
                                            <span>{event.location || 'N/A'}</span>
                                        </div>
                                        <div className="ticket-detail">
                                            <FaChair />
                                            <span>Seats: <strong>{ticket.seatNumbers?.join(', ') || 'N/A'}</strong></span>
                                        </div>

                                        <div className="ticket-actions">
                                            <button
                                                onClick={() => handleDownload(ticket._id)}
                                                className="btn-download"
                                                disabled={ticket.status === 'cancelled'}
                                            >
                                                <FaDownload /> Download
                                            </button>
                                            {ticket.status !== 'cancelled' && (
                                                <button
                                                    onClick={() => handleCancel(ticket._id)}
                                                    className="btn-cancel-small"
                                                    title="Cancel Booking"
                                                >
                                                    <FaTrash />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    {/* Hidden template for PDF generation */}
                                    <TicketReceipt ticket={{ ...ticket, event: ticket.eventId, seatNumber: ticket.seatNumbers?.join(', ') }} user={user} />
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
