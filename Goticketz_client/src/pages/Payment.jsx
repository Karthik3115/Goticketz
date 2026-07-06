import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import api from '../api';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardholderName: ''
    });

    // Get booking details from navigation state
    const bookingDetails = location.state;

    useEffect(() => {
        if (!user) {
            toast.error('Please login to continue');
            navigate('/login');
            return;
        }
        
        if (!bookingDetails) {
            toast.error('No booking details found');
            navigate('/');
            return;
        }
    }, [user, bookingDetails, navigate]);

    const handleCardInputChange = (e) => {
        const { name, value } = e.target;
        let formattedValue = value;

        // Format card number with spaces
        if (name === 'cardNumber') {
            formattedValue = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
            if (formattedValue.length > 19) return;
        }
        
        // Format expiry date
        if (name === 'expiryDate') {
            formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
            if (formattedValue.length > 5) return;
        }
        
        // Limit CVV to 3 digits
        if (name === 'cvv' && value.length > 3) return;

        setCardDetails(prev => ({
            ...prev,
            [name]: formattedValue
        }));
    };

    const handlePayment = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Validate payment details
            if (paymentMethod === 'card') {
                if (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardholderName) {
                    toast.error('Please fill all card details');
                    setLoading(false);
                    return;
                }
            }

            // Process payment and book tickets
            const paymentData = {
                eventId: bookingDetails.eventId,
                seatNumbers: bookingDetails.selectedSeats,
                paymentMethod,
                paymentDetails: paymentMethod === 'card' ? cardDetails : null,
                totalAmount: bookingDetails.totalAmount
            };

            await api.post('/tickets/book', paymentData);
            
            toast.success('Payment successful! Tickets booked.');
            navigate('/dashboard');
            
        } catch (error) {
            toast.error(error.response?.data?.message || 'Payment failed');
        } finally {
            setLoading(false);
        }
    };

    if (!bookingDetails) return null;

    return (
        <div className="payment-container">
            <div className="payment-content">
                <h1>Complete Your Payment</h1>
                
                {/* Order Summary */}
                <div className="order-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-item">
                        <span>Movie:</span>
                        <span>{bookingDetails.eventTitle}</span>
                    </div>
                    <div className="summary-item">
                        <span>Date:</span>
                        <span>{new Date(bookingDetails.eventDate).toLocaleDateString()}</span>
                    </div>
                    <div className="summary-item">
                        <span>Location:</span>
                        <span>{bookingDetails.eventLocation}</span>
                    </div>
                    <div className="summary-item">
                        <span>Seats:</span>
                        <span>{bookingDetails.selectedSeats.join(', ')}</span>
                    </div>
                    <div className="summary-item">
                        <span>Quantity:</span>
                        <span>{bookingDetails.selectedSeats.length} tickets</span>
                    </div>
                    <div className="summary-total">
                        <span>Total Amount:</span>
                        <span>Rs. {bookingDetails.totalAmount}</span>
                    </div>
                </div>

                {/* Payment Form */}
                <form onSubmit={handlePayment} className="payment-form">
                    <h2>Payment Details</h2>
                    
                    {/* Payment Method Selection */}
                    <div className="payment-methods">
                        <label className={`payment-method ${paymentMethod === 'card' ? 'active' : ''}`}>
                            <input
                                type="radio"
                                value="card"
                                checked={paymentMethod === 'card'}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            <span>Credit/Debit Card</span>
                        </label>
                        <label className={`payment-method ${paymentMethod === 'upi' ? 'active' : ''}`}>
                            <input
                                type="radio"
                                value="upi"
                                checked={paymentMethod === 'upi'}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            <span>UPI</span>
                        </label>
                    </div>

                    {/* Card Payment Form */}
                    {paymentMethod === 'card' && (
                        <div className="card-form">
                            <div className="form-group">
                                <label>Cardholder Name</label>
                                <input
                                    type="text"
                                    name="cardholderName"
                                    value={cardDetails.cardholderName}
                                    onChange={handleCardInputChange}
                                    placeholder="Enter cardholder name"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Card Number</label>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    value={cardDetails.cardNumber}
                                    onChange={handleCardInputChange}
                                    placeholder="1234 5678 9012 3456"
                                    required
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Expiry Date</label>
                                    <input
                                        type="text"
                                        name="expiryDate"
                                        value={cardDetails.expiryDate}
                                        onChange={handleCardInputChange}
                                        placeholder="MM/YY"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>CVV</label>
                                    <input
                                        type="text"
                                        name="cvv"
                                        value={cardDetails.cvv}
                                        onChange={handleCardInputChange}
                                        placeholder="123"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* UPI Payment */}
                    {paymentMethod === 'upi' && (
                        <div className="upi-form">
                            <p>You will be redirected to your UPI app to complete the payment.</p>
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="btn-pay" 
                        disabled={loading}
                    >
                        {loading ? 'Processing...' : `Pay Rs. ${bookingDetails.totalAmount}`}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Payment;